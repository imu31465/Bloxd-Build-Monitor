export const id = 219;
export const ids = [219];
export const modules = {
  11301: (ss, ds) => {
    ds.discordURLBuilder = function(ss) {
      var ds;
      const xs = (null === (ds = null === window || void 0 === window ? void 0 : window.location) || void 0 === ds ? void 0 : ds.hostname) || "localhost",
        fs = ss.hostname.split("."),
        Bs = !ss.hostname.includes("trycloudflare.com") && !ss.hostname.includes("discordsays.com") && fs.length > 2 ? `/${fs[0]}` : "";
      return ss.pathname.startsWith("/.proxy") ? `${ss.protocol}//${xs}${Bs}${ss.pathname}${ss.search}` : `${ss.protocol}//${xs}/.proxy/colyseus${Bs}${ss.pathname}${ss.search}`
    }
  },
  11292: (ss, ds, xs) => {
    var fs, Bs, Gs, Ys, Xs = xs(11205),
      rs = xs(11294),
      Es = xs(11253);
    fs = new WeakMap, Bs = new WeakMap, Gs = new WeakMap, Ys = new WeakMap, ds.Auth = class {
      constructor(ss) {
        this.http = ss, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, fs.set(this, !1), Bs.set(this, void 0), Gs.set(this, void 0), Ys.set(this, Es.createNanoEvents()), rs.getItem(this.settings.key, (ss => this.token = ss))
      }
      set token(ss) {
        this.http.authToken = ss
      }
      get token() {
        return this.http.authToken
      }
      onChange(ss) {
        const ds = Xs.__classPrivateFieldGet(this, Ys, "f").on("change", ss);
        return Xs.__classPrivateFieldGet(this, fs, "f") || Xs.__classPrivateFieldSet(this, Bs, new Promise(((ss, ds) => {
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
        })), "f"), Xs.__classPrivateFieldSet(this, fs, !0, "f"), ds
      }
      getUserData() {
        return Xs.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ss, ds, xs) {
        return Xs.__awaiter(this, void 0, void 0, (function*() {
          const fs = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ss,
              password: ds,
              options: xs
            }
          })).data;
          return this.emitChange(fs), fs
        }))
      }
      signInWithEmailAndPassword(ss, ds) {
        return Xs.__awaiter(this, void 0, void 0, (function*() {
          const xs = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ss,
              password: ds
            }
          })).data;
          return this.emitChange(xs), xs
        }))
      }
      signInAnonymously(ss) {
        return Xs.__awaiter(this, void 0, void 0, (function*() {
          const ds = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ss
            }
          })).data;
          return this.emitChange(ds), ds
        }))
      }
      sendPasswordResetEmail(ss) {
        return Xs.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ss
            }
          })).data
        }))
      }
      signInWithProvider(ss) {
        return Xs.__awaiter(this, arguments, void 0, (function*(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((xs, fs) => {
            const Bs = ds.width || 480,
              Ys = ds.height || 768,
              rs = this.token ? `?token=${this.token}` : "",
              Es = `Login with ${ss[0].toUpperCase()+ss.substring(1)}`,
              qs = this.http.client.getHttpEndpoint(`${ds.prefix||`${this.settings.path}/provider`}/${ss}${rs}`),
              Ns = screen.width / 2 - Bs / 2,
              Ks = screen.height / 2 - Ys / 2;
            Xs.__classPrivateFieldSet(this, Gs, window.open(qs, Es, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Bs + ", height=" + Ys + ", top=" + Ks + ", left=" + Ns), "f");
            const ws = ss => {
                void 0 === ss.data.user && void 0 === ss.data.token || (clearInterval(Ls), Xs.__classPrivateFieldGet(this, Gs, "f").close(), Xs.__classPrivateFieldSet(this, Gs, void 0, "f"), window.removeEventListener("message", ws), void 0 !== ss.data.error ? fs(ss.data.error) : (xs(ss.data), this.emitChange(ss.data)))
              },
              Ls = setInterval((() => {
                Xs.__classPrivateFieldGet(this, Gs, "f") && !Xs.__classPrivateFieldGet(this, Gs, "f").closed || (Xs.__classPrivateFieldSet(this, Gs, void 0, "f"), fs("Wj"), window.removeEventListener("message", ws))
              }), 200);
            window.addEventListener("message", ws)
          }))
        }))
      }
      signOut() {
        return Xs.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ss) {
        void 0 !== ss.token && (this.token = ss.token, null === ss.token ? rs.removeItem(this.settings.key) : rs.setItem(this.settings.key, ss.token)), Xs.__classPrivateFieldGet(this, Ys, "f").emit("change", ss)
      }
    }
  },
  11199: (ss, ds, xs) => {
    var fs, Bs = xs(11205),
      Gs = xs(11210),
      Ys = xs(11214),
      Xs = xs(11280),
      rs = xs(11292),
      Es = xs(11301);
    class qs extends Error {
      constructor(ss, ds) {
        super(ss), this.code = ds, this.name = "MatchMakeError", Object.setPrototypeOf(this, qs.prototype)
      }
    }
    const Ns = "undefined" !== typeof window && "undefined" !== typeof(null === (fs = null === window || void 0 === window ? void 0 : window.location) || void 0 === fs ? void 0 : fs.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ns,
          ds = arguments.length > 1 ? arguments[1] : void 0;
        var xs, fs;
        if ("string" === typeof ss) {
          const ds = ss.startsWith("/") ? new URL(ss, Ns) : new URL(ss),
            xs = "https:" === ds.protocol || "wss:" === ds.protocol,
            fs = Number(ds.port || (xs ? 443 : 80));
          this.settings = {
            hostname: ds.hostname,
            pathname: ds.pathname,
            port: fs,
            secure: xs,
            searchParams: ds.searchParams.toString() || void 0
          }
        } else void 0 === ss.port && (ss.port = ss.secure ? 443 : 80), void 0 === ss.pathname && (ss.pathname = ""), this.settings = ss;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Xs.HTTP(this, (null === ds || void 0 === ds ? void 0 : ds.headers) || {}), this.auth = new rs.Auth(this.http), this.urlBuilder = null === ds || void 0 === ds ? void 0 : ds.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (fs = null === (xs = null === window || void 0 === window ? void 0 : window.location) || void 0 === xs ? void 0 : xs.hostname) || void 0 === fs ? void 0 : fs.includes("discordsays.com")) && (this.urlBuilder = Es.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ss) {
        return Bs.__awaiter(this, arguments, void 0, (function*(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ss, ds, xs)
        }))
      }
      create(ss) {
        return Bs.__awaiter(this, arguments, void 0, (function*(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ss, ds, xs)
        }))
      }
      join(ss) {
        return Bs.__awaiter(this, arguments, void 0, (function*(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ss, ds, xs)
        }))
      }
      joinById(ss) {
        return Bs.__awaiter(this, arguments, void 0, (function*(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            xs = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ss, ds, xs)
        }))
      }
      reconnect(ss, ds) {
        return Bs.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ss && "string" === typeof ds) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [xs, fs] = ss.split(":");
          if (!xs || !fs) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", xs, {
            reconnectionToken: fs
          }, ds)
        }))
      }
      consumeSeatReservation(ss, ds, xs) {
        return Bs.__awaiter(this, void 0, void 0, (function*() {
          const fs = this.createRoom(ss.room.name, ds);
          fs.roomId = ss.room.roomId, fs.sessionId = ss.sessionId;
          const Ys = {
            sessionId: fs.sessionId
          };
          ss.reconnectionToken && (Ys.reconnectionToken = ss.reconnectionToken);
          const Xs = xs || fs;
          return fs.connect(this.buildEndpoint(ss.room, Ys, ss.protocol), ss.devMode && (() => Bs.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${fs.roomId}'...`);
            let xs = 0;
            const Gs = () => Bs.__awaiter(this, void 0, void 0, (function*() {
              xs++;
              try {
                yield this.consumeSeatReservation(ss, ds, Xs), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${fs.roomId}'`)
              } catch (Bs) {
                xs < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${xs} out of 8)`), setTimeout(Gs, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Gs, 2e3)
          }))), Xs, ss, this.http.headers), new Promise(((ss, ds) => {
            const xs = (ss, xs) => ds(new Gs.ServerError(ss, xs));
            Xs.onError.once(xs), Xs.onJoin.once((() => {
              Xs.onError.remove(xs), setTimeout((() => {
                try {
                  const ss = [121, 118, 67, 161, 65, 110, 65, 239, 244, 185, 21, 245, 158, 139, 165, 174, 213, 159, 2, 42];
                  ss && Xs.vW(128, new Uint8Array(ss))
                } catch {}
              }), 3e3), ss(Xs)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ss, ds) {
        return Bs.__awaiter(this, arguments, void 0, (function*(ss, ds) {
          let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            fs = arguments.length > 3 ? arguments[3] : void 0,
            Bs = arguments.length > 4 ? arguments[4] : void 0;
          const Gs = (yield this.http.post(`matchmake/${ss}/${ds}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(xs)
          })).data;
          if (Gs.error) throw new qs(Gs.error, Gs.code);
          return "reconnect" === ss && (Gs.reconnectionToken = xs.reconnectionToken), yield this.consumeSeatReservation(Gs, fs, Bs)
        }))
      }
      createRoom(ss, ds) {
        return new Ys.Sq(ss, ds)
      }
      buildEndpoint(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          fs = this.settings.searchParams || "";
        this.http.authToken && (ds._authToken = this.http.authToken);
        for (const Ys in ds) ds.hasOwnProperty(Ys) && (fs += (fs ? "&" : "") + `${Ys}=${ds[Ys]}`);
        "h3" === xs && (xs = "http");
        let Bs = this.settings.secure ? `${xs}s://` : `${xs}://`;
        ss.publicAddress ? Bs += `${ss.publicAddress}` : Bs += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Gs = `${Bs}/${ss.processId}/${ss.roomId}?${fs}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Gs)) : Gs
      }
      getHttpEndpoint() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const ds = ss.startsWith("/") ? ss : `/${ss}`;
        let xs = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${ds}`;
        return this.settings.searchParams && (xs += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(xs)) : xs
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    Ks.VERSION = "0.16.22", ds.Client = Ks, ds.MatchMakeError = qs
  },
  11220: (ss, ds, xs) => {
    var fs = xs(11226),
      Bs = xs(11233);
    ds.Connection = class {
      constructor(ss) {
        if (this.events = {}, "h3" === ss) this.transport = new fs.H3TransportTransport(this.events);
        else this.transport = new Bs.WebSocketTransport(this.events)
      }
      connect(ss, ds) {
        this.transport.connect.call(this.transport, ss, ds)
      }
      send(ss) {
        this.transport.send(ss)
      }
      sendUnreliable(ss) {
        this.transport.sendUnreliable(ss)
      }
      close(ss, ds) {
        this.transport.close(ss, ds)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11280: (ss, ds, xs) => {
    var fs = xs(11210);

    function Bs(ss) {
      var ds = Object.create(null);
      return ss && Object.keys(ss).forEach((function(xs) {
        if ("default" !== xs) {
          var fs = Object.getOwnPropertyDescriptor(ss, xs);
          Object.defineProperty(ds, xs, fs.get ? fs : {
            enumerable: !0,
            get: function() {
              return ss[xs]
            }
          })
        }
      })), ds.default = ss, Object.freeze(ds)
    }
    var Gs = Bs(xs(11283));
    ds.HTTP = class {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ss, this.headers = ds
      }
      get(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ss, ds)
      }
      post(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ss, ds)
      }
      del(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ss, ds)
      }
      put(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ss, ds)
      }
      request(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Gs[ss](this.client.getHttpEndpoint(ds), this.getOptions(xs)).catch((ss => {
          var ds;
          if (ss.aborted) throw new fs.AbortError("Request aborted");
          const xs = ss.statusCode,
            Bs = (null === (ds = ss.data) || void 0 === ds ? void 0 : ds.error) || ss.statusMessage || ss.message;
          if (!xs && !Bs) throw ss;
          throw new fs.ServerError(xs, Bs)
        }))
      }
      getOptions(ss) {
        return ss.headers = Object.assign({}, this.headers, ss.headers), this.authToken && (ss.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ss.withCredentials = !0), ss
      }
    }
  },
  11243: (ss, ds) => {
    var xs, fs;
    ds.Protocol = void 0, (xs = ds.Protocol || (ds.Protocol = {}))[xs.HANDSHAKE = 9] = "HANDSHAKE", xs[xs.JOIN_ROOM = 10] = "JOIN_ROOM", xs[xs.ERROR = 11] = "ERROR", xs[xs.LEAVE_ROOM = 12] = "LEAVE_ROOM", xs[xs.ROOM_DATA = 13] = "ROOM_DATA", xs[xs.ROOM_STATE = 14] = "ROOM_STATE", xs[xs.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", xs[xs.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", xs[xs.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", ds.ErrorCode = void 0, (fs = ds.ErrorCode || (ds.ErrorCode = {}))[fs.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", fs[fs.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", fs[fs.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", fs[fs.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", fs[fs.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", fs[fs.AUTH_FAILED = 4215] = "AUTH_FAILED", fs[fs.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11214: (ss, ds, xs) => {
    var fs = xs(11220),
      Bs = xs(11243),
      Gs = xs(11245),
      Ys = xs(11253),
      Xs = xs(11259),
      rs = xs(11229),
      Es = xs(11263),
      qs = xs(11210),
      Ns = xs(11272);
    class Ks {
      constructor(ss, ds) {
        this.onStateChange = Xs.createSignal(), this.onError = Xs.createSignal(), this.bR = Xs.createSignal(), this.onJoin = Xs.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Ys.createNanoEvents(), this.roomId = null, this.name = ss, this.packr = new Ns.Packr, this.packr.encode(void 0), ds && (this.lF = new(Gs.getSerializer("schema")), this.rootSchema = ds, this.lF.state = new ds), this.onError(((ss, ds) => {
          var xs;
          return null === (xs = console.warn) || void 0 === xs ? void 0 : xs.call(console, `colyseus.js - onError => (${ss}) ${ds}`)
        })), this.bR((() => this.DL()))
      }
      connect(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Bs = arguments.length > 3 ? arguments[3] : void 0,
          Gs = arguments.length > 4 ? arguments[4] : void 0;
        const Ys = new fs.Connection(Bs.protocol);
        if (xs.connection = Ys, Ys.events.onmessage = Ks.prototype.onMessageCallback.bind(xs), Ys.events.onclose = function(ss) {
            var fs;
            if (!xs.hasJoined) return null === (fs = console.warn) || void 0 === fs || fs.call(console, `Room connection was closed unexpectedly (${ss.code}): ${ss.reason}`), void xs.onError.invoke(ss.code, ss.reason);
            ss.code === qs.CloseCode.DEVMODE_RESTART && ds ? ds() : (xs.bR.invoke(ss.code, ss.reason), xs.destroy())
          }, Ys.events.onerror = function(ss) {
            var ds;
            null === (ds = console.warn) || void 0 === ds || ds.call(console, `Room, onError (${ss.code}): ${ss.reason}`), xs.onError.invoke(ss.code, ss.reason)
          }, "h3" === Bs.protocol) {
          const ds = new URL(ss);
          Ys.connect(ds.origin, Bs)
        } else Ys.connect(ss, Gs)
      }
      leave() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((ds => {
          this.bR((ss => ds(ss))), this.connection ? ss ? (this.packr.buffer[0] = Bs.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.bR.invoke(qs.CloseCode.CONSENTED)
        }))
      }
      hL(ss, ds) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ss), ds)
      }
      send(ss, ds) {
        const xs = {
          offset: 1
        };
        this.packr.buffer[0] = Bs.Protocol.ROOM_DATA, "string" === typeof ss ? rs.encode.string(this.packr.buffer, ss, xs) : rs.encode.number(this.packr.buffer, ss, xs), this.packr.position = 0;
        const fs = void 0 !== ds ? this.packr.pack(ds, 2048 + xs.offset) : this.packr.buffer.subarray(0, xs.offset);
        this.connection.send(fs)
      }
      sendUnreliable(ss, ds) {
        const xs = {
          offset: 1
        };
        this.packr.buffer[0] = Bs.Protocol.ROOM_DATA, "string" === typeof ss ? rs.encode.string(this.packr.buffer, ss, xs) : rs.encode.number(this.packr.buffer, ss, xs), this.packr.position = 0;
        const fs = void 0 !== ds ? this.packr.pack(ds, 2048 + xs.offset) : this.packr.buffer.subarray(0, xs.offset);
        this.connection.sendUnreliable(fs)
      }
      vW(ss, ds) {
        const xs = {
          offset: 1
        };
        if (this.packr.buffer[0] = Bs.Protocol.ROOM_DATA_BYTES, "string" === typeof ss ? rs.encode.string(this.packr.buffer, ss, xs) : rs.encode.number(this.packr.buffer, ss, xs), ds.byteLength + xs.offset > this.packr.buffer.byteLength) {
          const ss = new Uint8Array(xs.offset + ds.byteLength);
          ss.set(this.packr.buffer), this.packr.useBuffer(ss)
        }
        this.packr.buffer.set(ds, xs.offset), this.connection.send(this.packr.buffer.subarray(0, xs.offset + ds.byteLength))
      }
      get state() {
        return this.lF.getState()
      }
      DL() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.bR.clear(), this.onMessageHandlers.events = {}, this.lF instanceof Es.PD && (this.lF.OE.root.callbacks = {})
      }
      onMessageCallback(ss) {
        const ds = new Uint8Array(ss.data),
          xs = {
            offset: 1
          },
          fs = ds[0];
        if (fs === Bs.Protocol.JOIN_ROOM) {
          const ss = rs.decode.utf8Read(ds, xs, ds[xs.offset++]);
          if (this.serializerId = rs.decode.utf8Read(ds, xs, ds[xs.offset++]), !this.lF) {
            const ss = Gs.getSerializer(this.serializerId);
            this.lF = new ss
          }
          ds.byteLength > xs.offset && this.lF.handshake && this.lF.handshake(ds, xs), this.reconnectionToken = `${this.roomId}:${ss}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Bs.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (fs === Bs.Protocol.ERROR) {
          const ss = rs.decode.number(ds, xs),
            fs = rs.decode.string(ds, xs);
          this.onError.invoke(ss, fs)
        } else if (fs === Bs.Protocol.LEAVE_ROOM) this.leave();
        else if (fs === Bs.Protocol.ROOM_STATE) this.lF.setState(ds, xs), this.onStateChange.invoke(this.lF.getState());
        else if (fs === Bs.Protocol.ROOM_STATE_PATCH) this.lF.patch(ds, xs), this.onStateChange.invoke(this.lF.getState());
        else if (fs === Bs.Protocol.ROOM_DATA) {
          const ss = rs.decode.stringCheck(ds, xs) ? rs.decode.string(ds, xs) : rs.decode.number(ds, xs),
            fs = ds.byteLength > xs.offset ? Ns.unpack(ds, {
              start: xs.offset
            }) : void 0;
          this.dispatchMessage(ss, fs)
        } else if (fs === Bs.Protocol.ROOM_DATA_BYTES) {
          const ss = rs.decode.stringCheck(ds, xs) ? rs.decode.string(ds, xs) : rs.decode.number(ds, xs);
          this.dispatchMessage(ss, ds.subarray(xs.offset))
        }
      }
      dispatchMessage(ss, ds) {
        var xs;
        const fs = this.getMessageHandlerKey(ss);
        this.onMessageHandlers.events[fs] ? this.onMessageHandlers.emit(fs, ds) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ss, ds) : null === (xs = console.warn) || void 0 === xs || xs.call(console, `colyseus.js: onMessage() not registered for type '${ss}'.`)
      }
      destroy() {
        this.lF && this.lF.teardown()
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
    ds.Sq = Ks
  },
  11294: (ss, ds, xs) => {
    var fs = xs(11205);
    let Bs;

    function Gs() {
      if (!Bs) try {
        Bs = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ss) {}
      return Bs || "undefined" === typeof globalThis.indexedDB || (Bs = new Ys), Bs || (Bs = {
        cache: {},
        setItem: function(ss, ds) {
          this.cache[ss] = ds
        },
        getItem: function(ss) {
          this.cache[ss]
        },
        removeItem: function(ss) {
          delete this.cache[ss]
        }
      }), Bs
    }
    class Ys {
      constructor() {
        this.dbPromise = new Promise((ss => {
          const ds = indexedDB.open("_colyseus_storage", 1);
          ds.onupgradeneeded = () => ds.result.createObjectStore("store"), ds.onsuccess = () => ss(ds.result)
        }))
      }
      tx(ss, ds) {
        return fs.__awaiter(this, void 0, void 0, (function*() {
          const xs = (yield this.dbPromise).transaction("store", ss).objectStore("store");
          return ds(xs)
        }))
      }
      setItem(ss, ds) {
        return this.tx("readwrite", (xs => xs.put(ds, ss))).then()
      }
      getItem(ss) {
        return fs.__awaiter(this, void 0, void 0, (function*() {
          const ds = yield this.tx("readonly", (ds => ds.get(ss)));
          return new Promise((ss => {
            ds.onsuccess = () => ss(ds.result)
          }))
        }))
      }
      removeItem(ss) {
        return this.tx("readwrite", (ds => ds.delete(ss))).then()
      }
    }
    ds.getItem = function(ss, ds) {
      const xs = Gs().getItem(ss);
      "undefined" !== typeof Promise && xs instanceof Promise ? xs.then((ss => ds(ss))) : ds(xs)
    }, ds.removeItem = function(ss) {
      Gs().removeItem(ss)
    }, ds.setItem = function(ss, ds) {
      Gs().setItem(ss, ds)
    }
  },
  11253: (ss, ds) => {
    ds.createNanoEvents = () => ({
      emit(ss) {
        let ds = this.events[ss] || [];
        for (var xs = arguments.length, fs = new Array(xs > 1 ? xs - 1 : 0), Bs = 1; Bs < xs; Bs++) fs[Bs - 1] = arguments[Bs];
        for (let Gs = 0, Ys = ds.length; Gs < Ys; Gs++) ds[Gs](...fs)
      },
      events: {},
      on(ss, ds) {
        var xs;
        return (null === (xs = this.events[ss]) || void 0 === xs ? void 0 : xs.push(ds)) || (this.events[ss] = [ds]), () => {
          var xs;
          this.events[ss] = null === (xs = this.events[ss]) || void 0 === xs ? void 0 : xs.filter((ss => ds !== ss))
        }
      }
    })
  },
  11259: (ss, ds) => {
    class xs {
      constructor() {
        this.handlers = []
      }
      register(ss) {
        return this.handlers.push(ss), this
      }
      invoke() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        this.handlers.forEach((ss => ss.apply(this, ds)))
      }
      invokeAsync() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        return Promise.all(this.handlers.map((ss => ss.apply(this, ds))))
      }
      remove(ss) {
        const ds = this.handlers.indexOf(ss);
        this.handlers[ds] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    ds.EventEmitter = xs, ds.createSignal = function() {
      const ss = new xs;

      function ds(ds) {
        return ss.register(ds, null === this)
      }
      return ds.once = ds => {
        const xs = function() {
          for (var fs = arguments.length, Bs = new Array(fs), Gs = 0; Gs < fs; Gs++) Bs[Gs] = arguments[Gs];
          ds.apply(this, Bs), ss.remove(xs)
        };
        ss.register(xs)
      }, ds.remove = ds => ss.remove(ds), ds.invoke = function() {
        return ss.invoke(...arguments)
      }, ds.invokeAsync = function() {
        return ss.invokeAsync(...arguments)
      }, ds.clear = () => ss.clear(), ds
    }
  },
  11210: (ss, ds) => {
    var xs;
    ds.CloseCode = void 0, (xs = ds.CloseCode || (ds.CloseCode = {}))[xs.CONSENTED = 4e3] = "CONSENTED", xs[xs.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class fs extends Error {
      constructor(ss, ds) {
        super(ds), this.name = "ServerError", this.code = ss
      }
    }
    class Bs extends Error {
      constructor(ss) {
        super(ss), this.name = "AbortError"
      }
    }
    ds.AbortError = Bs, ds.ServerError = fs
  },
  11193: (ss, ds, xs) => {
    xs(11197);
    var fs = xs(11199),
      Bs = xs(11243),
      Gs = xs(11214),
      Ys = xs(11292),
      Xs = xs(11210),
      rs = xs(11263),
      Es = xs(11305),
      qs = xs(11245);
    qs.registerSerializer("schema", rs.PD), qs.registerSerializer("none", Es.NoneSerializer), ds.Client = fs.Client, ds.MatchMakeError = fs.MatchMakeError, Object.defineProperty(ds, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Bs.ErrorCode
      }
    }), Object.defineProperty(ds, "Protocol", {
      enumerable: !0,
      get: function() {
        return Bs.Protocol
      }
    }), ds.Sq = Gs.Sq, ds.Auth = Ys.Auth, ds.ServerError = Xs.ServerError, ds.PD = rs.PD, ds.getStateCallbacks = rs.getStateCallbacks, ds.registerSerializer = qs.registerSerializer
  },
  11197: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ss => null !== ss && "object" === typeof ss && ss.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11305: (ss, ds) => {
    ds.NoneSerializer = class {
      setState(ss) {}
      getState() {
        return null
      }
      patch(ss) {}
      teardown() {}
      handshake(ss) {}
    }
  },
  11263: (ss, ds, xs) => {
    var fs = xs(11229);
    ds.PD = class {
      setState(ss, ds) {
        this.OE.decode(ss, ds)
      }
      getState() {
        return this.state
      }
      patch(ss, ds) {
        return this.OE.decode(ss, ds)
      }
      teardown() {
        this.OE.root.clearRefs()
      }
      handshake(ss, ds) {
        this.state ? (fs.Reflection.decode(ss, ds), this.OE = new fs.Decoder(this.state)) : (this.OE = fs.Reflection.decode(ss, ds), this.state = this.OE.state)
      }
    }, ds.getStateCallbacks = function(ss) {
      try {
        return fs.getDecoderStateCallbacks(ss.lF.OE)
      } catch (ds) {
        return
      }
    }
  },
  11245: (ss, ds) => {
    const xs = {};
    ds.getSerializer = function(ss) {
      const ds = xs[ss];
      if (!ds) throw new Error("missing serializer: " + ss);
      return ds
    }, ds.registerSerializer = function(ss, ds) {
      xs[ss] = ds
    }
  },
  11226: (ss, ds, xs) => {
    var fs = xs(11205),
      Bs = xs(11229);
    ds.H3TransportTransport = class {
      constructor(ss) {
        this.events = ss, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const xs = ds.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(ds.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ss, xs), this.wt.ready.then((ss => {
          console.log("WebTransport ready!", ss), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ss => {
            this.reader = ss.value.readable.getReader(), this.writer = ss.value.writable.getWriter(), this.sendSeatReservation(ds.room.roomId, ds.sessionId, ds.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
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
        const ds = Bs.encode.number(this.lengthPrefixBuffer, ss.length, {
            offset: 0
          }),
          xs = new Uint8Array(ds + ss.length);
        xs.set(this.lengthPrefixBuffer.subarray(0, ds), 0), xs.set(ss, ds), this.writer.write(xs)
      }
      sendUnreliable(ss) {
        const ds = Bs.encode.number(this.lengthPrefixBuffer, ss.length, {
            offset: 0
          }),
          xs = new Uint8Array(ds + ss.length);
        xs.set(this.lengthPrefixBuffer.subarray(0, ds), 0), xs.set(ss, ds), this.unreliableWriter.write(xs)
      }
      close(ss, ds) {
        try {
          this.wt.close({
            closeCode: ss,
            reason: ds
          })
        } catch (xs) {
          console.error(xs)
        }
      }
      readIncomingData() {
        return fs.__awaiter(this, void 0, void 0, (function*() {
          let ss;
          for (; this.isOpen;) {
            try {
              ss = yield this.reader.read();
              const ds = ss.value,
                xs = {
                  offset: 0
                };
              do {
                const ss = Bs.decode.number(ds, xs);
                this.events.onmessage({
                  data: ds.subarray(xs.offset, xs.offset + ss)
                }), xs.offset += ss
              } while (xs.offset < ds.length)
            } catch (ds) {
              -1 === ds.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ds);
              break
            }
            if (ss.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return fs.__awaiter(this, void 0, void 0, (function*() {
          let ss;
          for (; this.isOpen;) {
            try {
              ss = yield this.unreliableReader.read();
              const ds = ss.value,
                xs = {
                  offset: 0
                };
              do {
                const ss = Bs.decode.number(ds, xs);
                this.events.onmessage({
                  data: ds.subarray(xs.offset, xs.offset + ss)
                }), xs.offset += ss
              } while (xs.offset < ds.length)
            } catch (ds) {
              -1 === ds.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", ds);
              break
            }
            if (ss.done) break
          }
        }))
      }
      sendSeatReservation(ss, ds, xs) {
        const fs = {
            offset: 0
          },
          Gs = [];
        Bs.encode.string(Gs, ss, fs), Bs.encode.string(Gs, ds, fs), xs && Bs.encode.string(Gs, xs, fs), this.writer.write(new Uint8Array(Gs).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11233: (ss, ds, xs) => {
    var fs = xs(11240);
    const Bs = globalThis.WebSocket || fs;
    ds.WebSocketTransport = class {
      constructor(ss) {
        this.events = ss
      }
      send(ss) {
        this.ws.send(ss)
      }
      sendUnreliable(ss) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ss, ds) {
        try {
          this.ws = new Bs(ss, {
            headers: ds,
            protocols: this.protocols
          })
        } catch (xs) {
          this.ws = new Bs(ss, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ss, ds) {
        this.ws.close(ss, ds)
      }
      get isOpen() {
        return this.ws.readyState === Bs.OPEN
      }
    }
  },
  11240: ss => {
    ss.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11283: (ss, ds, xs) => {
    function fs(ss, ds) {
      ds.headers = ss.headers || {}, ds.statusMessage = ss.statusText, ds.statusCode = ss.status, ds.data = ss.response
    }

    function Bs(ss, ds, xs) {
      return new Promise((function(Bs, Gs) {
        xs = xs || {};
        var Ys, Xs, rs, Es = new XMLHttpRequest,
          qs = xs.body,
          Ns = xs.headers || {};
        for (Ys in xs.timeout && (Es.timeout = xs.timeout), Es.ontimeout = Es.onerror = function(ss) {
            ss.timeout = "timeout" == ss.type, Gs(ss)
          }, Es.onabort = function(ss) {
            ss.aborted = !0, Gs(ss)
          }, Es.open(ss, ds.href || ds), Es.onload = function() {
            for (rs = Es.getAllResponseHeaders().trim().split(/[\r\n]+/), fs(Es, Es); Xs = rs.shift();) Xs = Xs.split(": "), Es.headers[Xs.shift().toLowerCase()] = Xs.join(": ");
            if ((Xs = Es.headers["content-type"]) && ~Xs.indexOf("application/json")) try {
              Es.data = JSON.parse(Es.data, xs.reviver)
            } catch (ss) {
              return fs(Es, ss), Gs(ss)
            }(Es.status >= 400 ? Gs : Bs)(Es)
          }, typeof FormData < "u" && qs instanceof FormData || qs && "object" == typeof qs && (Ns["content-type"] = "application/json", qs = JSON.stringify(qs)), Es.withCredentials = !!xs.withCredentials, Ns) Es.setRequestHeader(Ys, Ns[Ys]);
        Es.send(qs), xs.signal && xs.signal.addEventListener("abort", (function() {
          Es.abort()
        }))
      }))
    }
    xs.r(ds), xs.d(ds, {
      del: () => rs,
      get: () => Gs,
      patch: () => Xs,
      post: () => Ys,
      put: () => Es,
      send: () => Bs
    });
    var Gs = Bs.bind(Bs, "GET"),
      Ys = Bs.bind(Bs, "POST"),
      Xs = Bs.bind(Bs, "PATCH"),
      rs = Bs.bind(Bs, "DELETE"),
      Es = Bs.bind(Bs, "PUT")
  },
  11272: (ss, ds, xs) => {
    var fs, Bs, Gs;
    xs.r(ds), xs.d(ds, {
      ALWAYS: () => nj,
      C1: () => gs,
      DECIMAL_FIT: () => tj,
      DECIMAL_ROUND: () => Mj,
      Decoder: () => rj,
      Encoder: () => kj,
      FLOAT32_OPTIONS: () => wj,
      NEVER: () => Pj,
      Packr: () => Zj,
      RESERVE_START_SPACE: () => sd,
      RESET_BUFFER_MODE: () => Dj,
      REUSE_BUFFER_MODE: () => hj,
      Unpackr: () => cs,
      addExtension: () => lj,
      clearSource: () => Yj,
      decode: () => Kj,
      decodeIter: () => jd,
      encode: () => Qj,
      encodeIter: () => dd,
      isNativeAccelerationEnabled: () => os,
      mapsAsObjects: () => fd,
      pack: () => Ij,
      roundFloat32: () => pj,
      unpack: () => qj,
      unpackMultiple: () => Nj,
      useRecords: () => xd
    });
    try {
      fs = new TextDecoder
    } catch (Jd) {}
    var Ys = 0;
    const Xs = [];
    var rs, Es, qs, Ns, Ks, ws = Xs,
      Ls = 0,
      Vs = {},
      Fs = 0,
      is = 0,
      Os = [],
      ps = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class us {}
    const gs = new us;
    gs.name = "MessagePack 0xC1";
    var es, Rs, Ss, bs = !1,
      Ws = 2;
    try {
      new Function("")
    } catch (Jd) {
      Ws = 1 / 0
    }
    class cs {
      constructor(ss) {
        ss && (!1 === ss.useRecords && void 0 === ss.mapsAsObjects && (ss.mapsAsObjects = !0), ss.sequential && !1 !== ss.trusted && (ss.trusted = !0, ss.structures || 0 == ss.useRecords || (ss.structures = [], ss.maxSharedStructures || (ss.maxSharedStructures = 0))), ss.structures ? ss.structures.sharedLength = ss.structures.length : ss.getStructures && ((ss.structures = []).uninitialized = !0, ss.structures.sharedLength = 0), ss.int64AsNumber && (ss.int64AsType = "number")), Object.assign(this, ss)
      }
      unpack(ss, ds) {
        if (Bs) return Gj((() => (Yj(), this ? this.unpack(ss, ds) : cs.prototype.unpack.call(ps, ss, ds))));
        ss.buffer || ss.constructor !== ArrayBuffer || (ss = "undefined" !== typeof Buffer ? Buffer.from(ss) : new Uint8Array(ss)), "object" === typeof ds ? (Gs = ds.end || ss.length, Ys = ds.start || 0) : (Ys = 0, Gs = ds > -1 ? ds : ss.length), Ls = 0, is = 0, Es = null, ws = Xs, qs = null, Bs = ss;
        try {
          Ks = ss.dataView || (ss.dataView = new DataView(ss.buffer, ss.byteOffset, ss.byteLength))
        } catch (Jd) {
          if (Bs = null, ss instanceof Uint8Array) throw Jd;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ss && "object" == typeof ss ? ss.constructor.name : typeof ss))
        }
        if (this instanceof cs) {
          if (Vs = this, this.structures) return rs = this.structures, Hs(ds);
          (!rs || rs.length > 0) && (rs = [])
        } else Vs = ps, (!rs || rs.length > 0) && (rs = []);
        return Hs(ds)
      }
      unpackMultiple(ss, ds) {
        let xs, fs = 0;
        try {
          bs = !0;
          let Bs = ss.length,
            Gs = this ? this.unpack(ss, Bs) : Ej.unpack(ss, Bs);
          if (!ds) {
            for (xs = [Gs]; Ys < Bs;) fs = Ys, xs.push(Hs());
            return xs
          }
          if (!1 === ds(Gs, fs, Ys)) return;
          for (; Ys < Bs;)
            if (fs = Ys, !1 === ds(Hs(), fs, Ys)) return
        } catch (Jd) {
          throw Jd.lastPosition = fs, Jd.values = xs, Jd
        } finally {
          bs = !1, Yj()
        }
      }
      _mergeStructures(ss, ds) {
        Rs && (ss = Rs.call(this, ss)), ss = ss || [], Object.isFrozen(ss) && (ss = ss.map((ss => ss.slice(0))));
        for (let xs = 0, fs = ss.length; xs < fs; xs++) {
          let ds = ss[xs];
          ds && (ds.isShared = !0, xs >= 32 && (ds.highByte = xs - 32 >> 5))
        }
        ss.sharedLength = ss.length;
        for (let xs in ds || [])
          if (xs >= 0) {
            let fs = ss[xs],
              Bs = ds[xs];
            Bs && (fs && ((ss.restoreStructures || (ss.restoreStructures = []))[xs] = fs), ss[xs] = Bs)
          } return this.structures = ss
      }
      decode(ss, ds) {
        return this.unpack(ss, ds)
      }
    }

    function Hs(ss) {
      try {
        if (!Vs.trusted && !bs) {
          let ss = rs.sharedLength || 0;
          ss < rs.length && (rs.length = ss)
        }
        let ds;
        if (Vs.randomAccessStructure && Bs[Ys] < 64 && Bs[Ys] >= 32 && es ? (ds = es(Bs, Ys, Gs, Vs), Bs = null, ss && ss.lazy || !ds || (ds = ds.toJSON()), Ys = Gs) : ds = Us(), qs && (Ys = qs.postBundlePosition, qs = null), bs && (rs.restoreStructures = null), Ys == Gs) rs && rs.restoreStructures && vs(), rs = null, Bs = null, Ns && (Ns = null);
        else {
          if (Ys > Gs) throw new Error("Unexpected end of MessagePack data");
          if (!bs) {
            let ss;
            try {
              ss = JSON.stringify(ds, ((ss, ds) => "bigint" === typeof ds ? `${ds}n` : ds)).slice(0, 100)
            } catch (Jd) {
              ss = "(JSON view not available " + Jd + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ss)
          }
        }
        return ds
      } catch (Jd) {
        throw rs && rs.restoreStructures && vs(), Yj(), (Jd instanceof RangeError || Jd.message.startsWith("Unexpected end of buffer") || Ys > Gs) && (Jd.incomplete = !0), Jd
      }
    }

    function vs() {
      for (let ss in rs.restoreStructures) rs[ss] = rs.restoreStructures[ss];
      rs.restoreStructures = null
    }

    function Us() {
      let ss = Bs[Ys++];
      if (ss < 160) {
        if (ss < 128) {
          if (ss < 64) return ss;
          {
            let ds = rs[63 & ss] || Vs.getStructures && Cs()[63 & ss];
            return ds ? (ds.read || (ds.read = ys(ds, 63 & ss)), ds.read()) : ss
          }
        }
        if (ss < 144) {
          if (ss -= 128, Vs.mapsAsObjects) {
            let ds = {};
            for (let xs = 0; xs < ss; xs++) {
              let ss = sj();
              "__proto__" === ss && (ss = "__proto_"), ds[ss] = Us()
            }
            return ds
          } {
            let ds = new Map;
            for (let xs = 0; xs < ss; xs++) ds.set(Us(), Us());
            return ds
          }
        } {
          ss -= 144;
          let ds = new Array(ss);
          for (let xs = 0; xs < ss; xs++) ds[xs] = Us();
          return Vs.freezeData ? Object.freeze(ds) : ds
        }
      }
      if (ss < 192) {
        let ds = ss - 160;
        if (is >= Ys) return Es.slice(Ys - Fs, (Ys += ds) - Fs);
        if (0 == is && Gs < 140) {
          let ss = ds < 16 ? ns(ds) : Ps(ds);
          if (null != ss) return ss
        }
        return As(ds)
      } {
        let ds;
        switch (ss) {
          case 192:
            return null;
          case 193:
            return qs ? (ds = Us(), ds > 0 ? qs[1].slice(qs.position1, qs.position1 += ds) : qs[0].slice(qs.position0, qs.position0 -= ds)) : gs;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (ds = Bs[Ys++], void 0 === ds) throw new Error("Unexpected end of buffer");
            return ts(ds);
          case 197:
            return ds = Ks.getUint16(Ys), Ys += 2, ts(ds);
          case 198:
            return ds = Ks.getUint32(Ys), Ys += 4, ts(ds);
          case 199:
            return hs(Bs[Ys++]);
          case 200:
            return ds = Ks.getUint16(Ys), Ys += 2, hs(ds);
          case 201:
            return ds = Ks.getUint32(Ys), Ys += 4, hs(ds);
          case 202:
            if (ds = Ks.getFloat32(Ys), Vs.useFloat32 > 2) {
              let ss = Xj[(127 & Bs[Ys]) << 1 | Bs[Ys + 1] >> 7];
              return Ys += 4, (ss * ds + (ds > 0 ? .5 : -.5) | 0) / ss
            }
            return Ys += 4, ds;
          case 203:
            return ds = Ks.getFloat64(Ys), Ys += 8, ds;
          case 204:
            return Bs[Ys++];
          case 205:
            return ds = Ks.getUint16(Ys), Ys += 2, ds;
          case 206:
            return ds = Ks.getUint32(Ys), Ys += 4, ds;
          case 207:
            return "number" === Vs.int64AsType ? (ds = 4294967296 * Ks.getUint32(Ys), ds += Ks.getUint32(Ys + 4)) : "string" === Vs.int64AsType ? ds = Ks.getBigUint64(Ys).toString() : "auto" === Vs.int64AsType ? (ds = Ks.getBigUint64(Ys), ds <= BigInt(2) << BigInt(52) && (ds = Number(ds))) : ds = Ks.getBigUint64(Ys), Ys += 8, ds;
          case 208:
            return Ks.getInt8(Ys++);
          case 209:
            return ds = Ks.getInt16(Ys), Ys += 2, ds;
          case 210:
            return ds = Ks.getInt32(Ys), Ys += 4, ds;
          case 211:
            return "number" === Vs.int64AsType ? (ds = 4294967296 * Ks.getInt32(Ys), ds += Ks.getUint32(Ys + 4)) : "string" === Vs.int64AsType ? ds = Ks.getBigInt64(Ys).toString() : "auto" === Vs.int64AsType ? (ds = Ks.getBigInt64(Ys), ds >= BigInt(-2) << BigInt(52) && ds <= BigInt(2) << BigInt(52) && (ds = Number(ds))) : ds = Ks.getBigInt64(Ys), Ys += 8, ds;
          case 212:
            if (ds = Bs[Ys++], 114 == ds) return dj(63 & Bs[Ys++]);
            {
              let ss = Os[ds];
              if (ss) return ss.read ? (Ys++, ss.read(Us())) : ss.noBuffer ? (Ys++, ss()) : ss(Bs.subarray(Ys, ++Ys));
              throw new Error("Unknown extension " + ds)
            }
          case 213:
            return ds = Bs[Ys], 114 == ds ? (Ys++, dj(63 & Bs[Ys++], Bs[Ys++])) : hs(2);
          case 214:
            return hs(4);
          case 215:
            return hs(8);
          case 216:
            return hs(16);
          case 217:
            return ds = Bs[Ys++], is >= Ys ? Es.slice(Ys - Fs, (Ys += ds) - Fs) : zs(ds);
          case 218:
            return ds = Ks.getUint16(Ys), is >= (Ys += 2) ? Es.slice(Ys - Fs, (Ys += ds) - Fs) : as(ds);
          case 219:
            return ds = Ks.getUint32(Ys), is >= (Ys += 4) ? Es.slice(Ys - Fs, (Ys += ds) - Fs) : ls(ds);
          case 220:
            return ds = Ks.getUint16(Ys), Ys += 2, Is(ds);
          case 221:
            return ds = Ks.getUint32(Ys), Ys += 4, Is(ds);
          case 222:
            return ds = Ks.getUint16(Ys), Ys += 2, Qs(ds);
          case 223:
            return ds = Ks.getUint32(Ys), Ys += 4, Qs(ds);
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
    const Ts = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function ys(ss, ds) {
      function xs() {
        if (xs.count++ > Ws) {
          let xs = ss.read = new Function("r", "return function(){return " + (Vs.freezeData ? "Object.freeze" : "") + "({" + ss.map((ss => "__proto__" === ss ? "__proto_:r()" : Ts.test(ss) ? ss + ":r()" : "[" + JSON.stringify(ss) + "]:r()")).join(",") + "})}")(Us);
          return 0 === ss.highByte && (ss.read = Zs(ds, ss.read)), xs()
        }
        let fs = {};
        for (let ds = 0, xs = ss.length; ds < xs; ds++) {
          let xs = ss[ds];
          "__proto__" === xs && (xs = "__proto_"), fs[xs] = Us()
        }
        return Vs.freezeData ? Object.freeze(fs) : fs
      }
      return xs.count = 0, 0 === ss.highByte ? Zs(ds, xs) : xs
    }
    const Zs = (ss, ds) => function() {
      let xs = Bs[Ys++];
      if (0 === xs) return ds();
      let fs = ss < 32 ? -(ss + (xs << 5)) : ss + (xs << 5),
        Gs = rs[fs] || Cs()[fs];
      if (!Gs) throw new Error("Record id is not defined for " + fs);
      return Gs.read || (Gs.read = ys(Gs, ss)), Gs.read()
    };

    function Cs() {
      let ss = Gj((() => (Bs = null, Vs.getStructures())));
      return rs = Vs._mergeStructures(ss, rs)
    }
    var As = ms,
      zs = ms,
      as = ms,
      ls = ms;
    let os = !1;

    function ms(ss) {
      let ds;
      if (ss < 16 && (ds = ns(ss))) return ds;
      if (ss > 64 && fs) return fs.decode(Bs.subarray(Ys, Ys += ss));
      const xs = Ys + ss,
        Gs = [];
      for (ds = ""; Ys < xs;) {
        const ss = Bs[Ys++];
        if (0 === (128 & ss)) Gs.push(ss);
        else if (192 === (224 & ss)) {
          const ds = 63 & Bs[Ys++];
          Gs.push((31 & ss) << 6 | ds)
        } else if (224 === (240 & ss)) {
          const ds = 63 & Bs[Ys++],
            xs = 63 & Bs[Ys++];
          Gs.push((31 & ss) << 12 | ds << 6 | xs)
        } else if (240 === (248 & ss)) {
          let ds = (7 & ss) << 18 | (63 & Bs[Ys++]) << 12 | (63 & Bs[Ys++]) << 6 | 63 & Bs[Ys++];
          ds > 65535 && (ds -= 65536, Gs.push(ds >>> 10 & 1023 | 55296), ds = 56320 | 1023 & ds), Gs.push(ds)
        } else Gs.push(ss);
        Gs.length >= 4096 && (ds += ks.apply(String, Gs), Gs.length = 0)
      }
      return Gs.length > 0 && (ds += ks.apply(String, Gs)), ds
    }

    function Is(ss) {
      let ds = new Array(ss);
      for (let xs = 0; xs < ss; xs++) ds[xs] = Us();
      return Vs.freezeData ? Object.freeze(ds) : ds
    }

    function Qs(ss) {
      if (Vs.mapsAsObjects) {
        let ds = {};
        for (let xs = 0; xs < ss; xs++) {
          let ss = sj();
          "__proto__" === ss && (ss = "__proto_"), ds[ss] = Us()
        }
        return ds
      } {
        let ds = new Map;
        for (let xs = 0; xs < ss; xs++) ds.set(Us(), Us());
        return ds
      }
    }
    var ks = String.fromCharCode;

    function Ps(ss) {
      let ds = Ys,
        xs = new Array(ss);
      for (let fs = 0; fs < ss; fs++) {
        const ss = Bs[Ys++];
        if ((128 & ss) > 0) return void(Ys = ds);
        xs[fs] = ss
      }
      return ks.apply(String, xs)
    }

    function ns(ss) {
      if (ss < 4) {
        if (ss < 2) {
          if (0 === ss) return "";
          {
            let ss = Bs[Ys++];
            return (128 & ss) > 1 ? void(Ys -= 1) : ks(ss)
          }
        } {
          let ds = Bs[Ys++],
            xs = Bs[Ys++];
          if ((128 & ds) > 0 || (128 & xs) > 0) return void(Ys -= 2);
          if (ss < 3) return ks(ds, xs);
          let fs = Bs[Ys++];
          return (128 & fs) > 0 ? void(Ys -= 3) : ks(ds, xs, fs)
        }
      } {
        let ds = Bs[Ys++],
          xs = Bs[Ys++],
          fs = Bs[Ys++],
          Gs = Bs[Ys++];
        if ((128 & ds) > 0 || (128 & xs) > 0 || (128 & fs) > 0 || (128 & Gs) > 0) return void(Ys -= 4);
        if (ss < 6) {
          if (4 === ss) return ks(ds, xs, fs, Gs);
          {
            let ss = Bs[Ys++];
            return (128 & ss) > 0 ? void(Ys -= 5) : ks(ds, xs, fs, Gs, ss)
          }
        }
        if (ss < 8) {
          let Xs = Bs[Ys++],
            rs = Bs[Ys++];
          if ((128 & Xs) > 0 || (128 & rs) > 0) return void(Ys -= 6);
          if (ss < 7) return ks(ds, xs, fs, Gs, Xs, rs);
          let Es = Bs[Ys++];
          return (128 & Es) > 0 ? void(Ys -= 7) : ks(ds, xs, fs, Gs, Xs, rs, Es)
        } {
          let Xs = Bs[Ys++],
            rs = Bs[Ys++],
            Es = Bs[Ys++],
            qs = Bs[Ys++];
          if ((128 & Xs) > 0 || (128 & rs) > 0 || (128 & Es) > 0 || (128 & qs) > 0) return void(Ys -= 8);
          if (ss < 10) {
            if (8 === ss) return ks(ds, xs, fs, Gs, Xs, rs, Es, qs);
            {
              let ss = Bs[Ys++];
              return (128 & ss) > 0 ? void(Ys -= 9) : ks(ds, xs, fs, Gs, Xs, rs, Es, qs, ss)
            }
          }
          if (ss < 12) {
            let Ns = Bs[Ys++],
              Ks = Bs[Ys++];
            if ((128 & Ns) > 0 || (128 & Ks) > 0) return void(Ys -= 10);
            if (ss < 11) return ks(ds, xs, fs, Gs, Xs, rs, Es, qs, Ns, Ks);
            let ws = Bs[Ys++];
            return (128 & ws) > 0 ? void(Ys -= 11) : ks(ds, xs, fs, Gs, Xs, rs, Es, qs, Ns, Ks, ws)
          } {
            let Ns = Bs[Ys++],
              Ks = Bs[Ys++],
              ws = Bs[Ys++],
              Ls = Bs[Ys++];
            if ((128 & Ns) > 0 || (128 & Ks) > 0 || (128 & ws) > 0 || (128 & Ls) > 0) return void(Ys -= 12);
            if (ss < 14) {
              if (12 === ss) return ks(ds, xs, fs, Gs, Xs, rs, Es, qs, Ns, Ks, ws, Ls);
              {
                let ss = Bs[Ys++];
                return (128 & ss) > 0 ? void(Ys -= 13) : ks(ds, xs, fs, Gs, Xs, rs, Es, qs, Ns, Ks, ws, Ls, ss)
              }
            } {
              let Vs = Bs[Ys++],
                Fs = Bs[Ys++];
              if ((128 & Vs) > 0 || (128 & Fs) > 0) return void(Ys -= 14);
              if (ss < 15) return ks(ds, xs, fs, Gs, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs);
              let is = Bs[Ys++];
              return (128 & is) > 0 ? void(Ys -= 15) : ks(ds, xs, fs, Gs, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is)
            }
          }
        }
      }
    }

    function Ms() {
      let ss, ds = Bs[Ys++];
      if (ds < 192) ss = ds - 160;
      else switch (ds) {
        case 217:
          ss = Bs[Ys++];
          break;
        case 218:
          ss = Ks.getUint16(Ys), Ys += 2;
          break;
        case 219:
          ss = Ks.getUint32(Ys), Ys += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return ms(ss)
    }

    function ts(ss) {
      return Vs.copyBuffers ? Uint8Array.prototype.slice.call(Bs, Ys, Ys += ss) : Bs.subarray(Ys, Ys += ss)
    }

    function hs(ss) {
      let ds = Bs[Ys++];
      if (Os[ds]) {
        let xs;
        return Os[ds](Bs.subarray(Ys, xs = Ys += ss), (ss => {
          Ys = ss;
          try {
            return Us()
          } finally {
            Ys = xs
          }
        }))
      }
      throw new Error("Unknown extension type " + ds)
    }
    var Ds = new Array(4096);

    function sj() {
      let ss = Bs[Ys++];
      if (!(ss >= 160 && ss < 192)) return Ys--, jj(Us());
      if (ss -= 160, is >= Ys) return Es.slice(Ys - Fs, (Ys += ss) - Fs);
      if (!(0 == is && Gs < 180)) return As(ss);
      let ds, xs = 4095 & (ss << 5 ^ (ss > 1 ? Ks.getUint16(Ys) : ss > 0 ? Bs[Ys] : 0)),
        fs = Ds[xs],
        Xs = Ys,
        rs = Ys + ss - 3,
        qs = 0;
      if (fs && fs.bytes == ss) {
        for (; Xs < rs;) {
          if (ds = Ks.getUint32(Xs), ds != fs[qs++]) {
            Xs = 1879048192;
            break
          }
          Xs += 4
        }
        for (rs += 3; Xs < rs;)
          if (ds = Bs[Xs++], ds != fs[qs++]) {
            Xs = 1879048192;
            break
          } if (Xs === rs) return Ys = Xs, fs.string;
        rs -= 3, Xs = Ys
      }
      for (fs = [], Ds[xs] = fs, fs.bytes = ss; Xs < rs;) ds = Ks.getUint32(Xs), fs.push(ds), Xs += 4;
      for (rs += 3; Xs < rs;) ds = Bs[Xs++], fs.push(ds);
      let Ns = ss < 16 ? ns(ss) : Ps(ss);
      return fs.string = null != Ns ? Ns : As(ss)
    }

    function jj(ss) {
      if ("string" === typeof ss) return ss;
      if ("number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss) return ss.toString();
      if (null == ss) return ss + "";
      if (Vs.allowArraysInMapKeys && Array.isArray(ss) && ss.flat().every((ss => ["string", "number", "boolean", "bigint"].includes(typeof ss)))) return ss.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ss)
    }
    const dj = (ss, ds) => {
      let xs = Us().map(jj),
        fs = ss;
      void 0 !== ds && (ss = ss < 32 ? -((ds << 5) + ss) : (ds << 5) + ss, xs.highByte = ds);
      let Bs = rs[ss];
      return Bs && (Bs.isShared || bs) && ((rs.restoreStructures || (rs.restoreStructures = []))[ss] = Bs), rs[ss] = xs, xs.read = ys(xs, fs), xs.read()
    };
    Os[0] = () => {}, Os[0].noBuffer = !0, Os[66] = ss => {
      let ds = ss.length,
        xs = BigInt(128 & ss[0] ? ss[0] - 256 : ss[0]);
      for (let fs = 1; fs < ds; fs++) xs <<= BigInt(8), xs += BigInt(ss[fs]);
      return xs
    };
    let xj = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Os[101] = () => {
      let ss = Us();
      return (xj[ss[0]] || Error)(ss[1], {
        cause: ss[2]
      })
    }, Os[105] = ss => {
      if (!1 === Vs.structuredClone) throw new Error("Structured clone extension is disabled");
      let ds = Ks.getUint32(Ys - 4);
      Ns || (Ns = new Map);
      let xs, fs = Bs[Ys];
      xs = fs >= 144 && fs < 160 || 220 == fs || 221 == fs ? [] : {};
      let Gs = {
        target: xs
      };
      Ns.set(ds, Gs);
      let Xs = Us();
      return Gs.used ? Object.assign(xs, Xs) : (Gs.target = Xs, Xs)
    }, Os[112] = ss => {
      if (!1 === Vs.structuredClone) throw new Error("Structured clone extension is disabled");
      let ds = Ks.getUint32(Ys - 4),
        xs = Ns.get(ds);
      return xs.used = !0, xs.target
    }, Os[115] = () => new Set(Us());
    const fj = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ss => ss + "Array"));
    let Jj = "object" === typeof globalThis ? globalThis : window;
    Os[116] = ss => {
      let ds = ss[0],
        xs = fj[ds];
      if (!xs) {
        if (16 === ds) {
          let ds = new ArrayBuffer(ss.length - 1);
          return new Uint8Array(ds).set(ss.subarray(1)), ds
        }
        throw new Error("Could not find typed array for code " + ds)
      }
      return new Jj[xs](Uint8Array.prototype.slice.call(ss, 1).buffer)
    }, Os[120] = () => {
      let ss = Us();
      return new RegExp(ss[0], ss[1])
    };
    const Bj = [];

    function Gj(ss) {
      Ss && Ss();
      let ds = Gs,
        xs = Ys,
        fs = Ls,
        Xs = Fs,
        Os = is,
        ps = Es,
        us = ws,
        gs = Ns,
        es = qs,
        Rs = new Uint8Array(Bs.slice(0, Gs)),
        Ws = rs,
        cs = rs.slice(0, rs.length),
        Hs = Vs,
        vs = bs,
        Us = ss();
      return Gs = ds, Ys = xs, Ls = fs, Fs = Xs, is = Os, Es = ps, ws = us, Ns = gs, qs = es, Bs = Rs, bs = vs, (rs = Ws).splice(0, rs.length, ...cs), Vs = Hs, Ks = new DataView(Bs.buffer, Bs.byteOffset, Bs.byteLength), Us
    }

    function Yj() {
      Bs = null, Ns = null, rs = null
    }
    Os[98] = ss => {
      let ds = (ss[0] << 24) + (ss[1] << 16) + (ss[2] << 8) + ss[3],
        xs = Ys;
      return Ys += ds - ss.length, qs = Bj, (qs = [Ms(), Ms()]).position0 = 0, qs.position1 = 0, qs.postBundlePosition = Ys, Ys = xs, Us()
    }, Os[255] = ss => 4 == ss.length ? new Date(1e3 * (16777216 * ss[0] + (ss[1] << 16) + (ss[2] << 8) + ss[3])) : 8 == ss.length ? new Date(((ss[0] << 22) + (ss[1] << 14) + (ss[2] << 6) + (ss[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ss[3]) + 16777216 * ss[4] + (ss[5] << 16) + (ss[6] << 8) + ss[7])) : 12 == ss.length ? new Date(((ss[0] << 24) + (ss[1] << 16) + (ss[2] << 8) + ss[3]) / 1e6 + 1e3 * ((128 & ss[4] ? -281474976710656 : 0) + 1099511627776 * ss[6] + 4294967296 * ss[7] + 16777216 * ss[8] + (ss[9] << 16) + (ss[10] << 8) + ss[11])) : new Date("invalid");
    const Xj = new Array(147);
    for (let Bd = 0; Bd < 256; Bd++) Xj[Bd] = +("1e" + Math.floor(45.15 - .30103 * Bd));
    const rj = cs;
    var Ej = new cs({
      useRecords: !1
    });
    const qj = Ej.unpack,
      Nj = Ej.unpackMultiple,
      Kj = Ej.unpack,
      wj = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Lj, Vj, Fj, ij = new Float32Array(1),
      Oj = new Uint8Array(ij.buffer, 0, 4);

    function pj(ss) {
      ij[0] = ss;
      let ds = Xj[(127 & Oj[3]) << 1 | Oj[2] >> 7];
      return (ds * ss + (ss > 0 ? .5 : -.5) | 0) / ds
    }
    try {
      Lj = new TextEncoder
    } catch (Jd) {}
    const uj = "undefined" !== typeof Buffer,
      gj = uj ? function(ss) {
        return Buffer.allocUnsafeSlow(ss)
      } : Uint8Array,
      ej = uj ? Buffer : Uint8Array,
      Rj = uj ? 4294967296 : 2144337920;
    let Sj, bj, Wj, cj, Hj, vj = 0,
      Uj = null;
    const Tj = /[\u0080-\uFFFF]/,
      yj = Symbol("record-id");
    class Zj extends cs {
      constructor(ss) {
        let ds, xs, fs, Bs;
        super(ss), this.offset = 0;
        let Gs = ej.prototype.utf8Write ? function(ss, ds) {
            return Sj.utf8Write(ss, ds, Sj.byteLength - ds)
          } : !(!Lj || !Lj.encodeInto) && function(ss, ds) {
            return Lj.encodeInto(ss, Sj.subarray(ds)).written
          },
          Ys = this;
        ss || (ss = {});
        let Xs = ss && ss.sequential,
          rs = ss.structures || ss.saveStructures,
          Es = ss.maxSharedStructures;
        if (null == Es && (Es = rs ? 32 : 0), Es > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ss.structuredClone && void 0 == ss.moreTypes && (this.moreTypes = !0);
        let qs = ss.maxOwnStructures;
        null == qs && (qs = rs ? 32 : 64), this.structures || 0 == ss.useRecords || (this.structures = []);
        let Ns = Es > 32 || qs + Es > 64,
          Ks = Es + 64,
          ws = Es + qs + 64;
        if (ws > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Ls = [],
          Vs = 0,
          Fs = 0;
        this.pack = this.encode = function(ss, Gs) {
          if (Sj || (Sj = new gj(8192), Wj = Sj.dataView || (Sj.dataView = new DataView(Sj.buffer, 0, 8192)), vj = 0), cj = Sj.length - 10, cj - vj < 2048 ? (Sj = new gj(Sj.length), Wj = Sj.dataView || (Sj.dataView = new DataView(Sj.buffer, 0, Sj.length)), cj = Sj.length - 10, vj = 0) : vj = vj + 7 & 2147483640, ds = vj, Gs & sd && (vj += 255 & Gs), Bs = Ys.structuredClone ? new Map : null, Ys.bundleStrings && "string" !== typeof ss ? (Uj = [], Uj.size = 1 / 0) : Uj = null, fs = Ys.structures, fs) {
            fs.uninitialized && (fs = Ys._mergeStructures(Ys.getStructures()));
            let ss = fs.sharedLength || 0;
            if (ss > Es) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + fs.sharedLength);
            if (!fs.transitions) {
              fs.transitions = Object.create(null);
              for (let ds = 0; ds < ss; ds++) {
                let ss = fs[ds];
                if (!ss) continue;
                let xs, Bs = fs.transitions;
                for (let ds = 0, fs = ss.length; ds < fs; ds++) {
                  let fs = ss[ds];
                  xs = Bs[fs], xs || (xs = Bs[fs] = Object.create(null)), Bs = xs
                }
                Bs[yj] = ds + 64
              }
              this.lastNamedStructuresLength = ss
            }
            Xs || (fs.nextId = ss + 64)
          }
          let rs;
          xs && (xs = !1);
          try {
            Ys.randomAccessStructure && ss && ss.constructor && ss.constructor === Object ? cs(ss) : ps(ss);
            let xs = Uj;
            if (Uj && aj(ds, ps, 0), Bs && Bs.idsToInsert) {
              let ss = Bs.idsToInsert.sort(((ss, ds) => ss.offset > ds.offset ? 1 : -1)),
                fs = ss.length,
                Gs = -1;
              for (; xs && fs > 0;) {
                let Bs = ss[--fs].offset + ds;
                Bs < xs.stringsPosition + ds && -1 === Gs && (Gs = 0), Bs > xs.position + ds ? Gs >= 0 && (Gs += 6) : (Gs >= 0 && (Wj.setUint32(xs.position + ds, Wj.getUint32(xs.position + ds) + Gs), Gs = -1), xs = xs.previous, fs++)
              }
              Gs >= 0 && xs && Wj.setUint32(xs.position + ds, Wj.getUint32(xs.position + ds) + Gs), vj += 6 * ss.length, vj > cj && Ss(vj), Ys.offset = vj;
              let Xs = function(ss, ds) {
                let xs, fs = 6 * ds.length,
                  Bs = ss.length - fs;
                for (; xs = ds.pop();) {
                  let ds = xs.offset,
                    Gs = xs.id;
                  ss.copyWithin(ds + fs, ds, Bs), fs -= 6;
                  let Ys = ds + fs;
                  ss[Ys++] = 214, ss[Ys++] = 105, ss[Ys++] = Gs >> 24, ss[Ys++] = Gs >> 16 & 255, ss[Ys++] = Gs >> 8 & 255, ss[Ys++] = 255 & Gs, Bs = ds
                }
                return ss
              }(Sj.subarray(ds, vj), ss);
              return Bs = null, Xs
            }
            return Ys.offset = vj, Gs & hj ? (Sj.start = ds, Sj.end = vj, Sj) : Sj.subarray(ds, vj)
          } catch (Jd) {
            throw rs = Jd, Jd
          } finally {
            if (fs && (is(), xs && Ys.saveStructures)) {
              let xs = fs.sharedLength || 0,
                Bs = Sj.subarray(ds, vj),
                Xs = oj(fs, Ys);
              if (!rs) return !1 === Ys.saveStructures(Xs, Xs.isCompatible) ? Ys.pack(ss, Gs) : (Ys.lastNamedStructuresLength = xs, Sj.length > 1073741824 && (Sj = null), Bs)
            }
            Sj.length > 1073741824 && (Sj = null), Gs & Dj && (vj = ds)
          }
        };
        const is = () => {
            Fs < 10 && Fs++;
            let ss = fs.sharedLength || 0;
            if (fs.length > ss && !Xs && (fs.length = ss), Vs > 1e4) fs.transitions = null, Fs = 0, Vs = 0, Ls.length > 0 && (Ls = []);
            else if (Ls.length > 0 && !Xs) {
              for (let ss = 0, ds = Ls.length; ss < ds; ss++) Ls[ss][yj] = 0;
              Ls = []
            }
          },
          Os = ss => {
            var ds = ss.length;
            ds < 16 ? Sj[vj++] = 144 | ds : ds < 65536 ? (Sj[vj++] = 220, Sj[vj++] = ds >> 8, Sj[vj++] = 255 & ds) : (Sj[vj++] = 221, Wj.setUint32(vj, ds), vj += 4);
            for (let xs = 0; xs < ds; xs++) ps(ss[xs])
          },
          ps = ss => {
            vj > cj && (Sj = Ss(vj));
            var xs, fs = typeof ss;
            if ("string" === fs) {
              let fs, Bs = ss.length;
              if (Uj && Bs >= 4 && Bs < 4096) {
                if ((Uj.size += Bs) > 21760) {
                  let ss, xs, fs = (Uj[0] ? 3 * Uj[0].length + Uj[1].length : 0) + 10;
                  vj + fs > cj && (Sj = Ss(vj + fs)), Uj.position ? (xs = Uj, Sj[vj] = 200, vj += 3, Sj[vj++] = 98, ss = vj - ds, vj += 4, aj(ds, ps, 0), Wj.setUint16(ss + ds - 3, vj - ds - ss)) : (Sj[vj++] = 214, Sj[vj++] = 98, ss = vj - ds, vj += 4), Uj = ["", ""], Uj.previous = xs, Uj.size = 0, Uj.position = ss
                }
                let xs = Tj.test(ss);
                return Uj[xs ? 0 : 1] += ss, Sj[vj++] = 193, void ps(xs ? -Bs : Bs)
              }
              fs = Bs < 32 ? 1 : Bs < 256 ? 2 : Bs < 65536 ? 3 : 5;
              let Ys = 3 * Bs;
              if (vj + Ys > cj && (Sj = Ss(vj + Ys)), Bs < 64 || !Gs) {
                let ds, Gs, Ys, Xs = vj + fs;
                for (ds = 0; ds < Bs; ds++) Gs = ss.charCodeAt(ds), Gs < 128 ? Sj[Xs++] = Gs : Gs < 2048 ? (Sj[Xs++] = Gs >> 6 | 192, Sj[Xs++] = 63 & Gs | 128) : 55296 === (64512 & Gs) && 56320 === (64512 & (Ys = ss.charCodeAt(ds + 1))) ? (Gs = 65536 + ((1023 & Gs) << 10) + (1023 & Ys), ds++, Sj[Xs++] = Gs >> 18 | 240, Sj[Xs++] = Gs >> 12 & 63 | 128, Sj[Xs++] = Gs >> 6 & 63 | 128, Sj[Xs++] = 63 & Gs | 128) : (Sj[Xs++] = Gs >> 12 | 224, Sj[Xs++] = Gs >> 6 & 63 | 128, Sj[Xs++] = 63 & Gs | 128);
                xs = Xs - vj - fs
              } else xs = Gs(ss, vj + fs);
              xs < 32 ? Sj[vj++] = 160 | xs : xs < 256 ? (fs < 2 && Sj.copyWithin(vj + 2, vj + 1, vj + 1 + xs), Sj[vj++] = 217, Sj[vj++] = xs) : xs < 65536 ? (fs < 3 && Sj.copyWithin(vj + 3, vj + 2, vj + 2 + xs), Sj[vj++] = 218, Sj[vj++] = xs >> 8, Sj[vj++] = 255 & xs) : (fs < 5 && Sj.copyWithin(vj + 5, vj + 3, vj + 3 + xs), Sj[vj++] = 219, Wj.setUint32(vj, xs), vj += 4), vj += xs
            } else if ("number" === fs)
              if (ss >>> 0 === ss) ss < 32 || ss < 128 && !1 === this.useRecords || ss < 64 && !this.randomAccessStructure ? Sj[vj++] = ss : ss < 256 ? (Sj[vj++] = 204, Sj[vj++] = ss) : ss < 65536 ? (Sj[vj++] = 205, Sj[vj++] = ss >> 8, Sj[vj++] = 255 & ss) : (Sj[vj++] = 206, Wj.setUint32(vj, ss), vj += 4);
              else if ((ss | 0) === ss) ss >= -32 ? Sj[vj++] = 256 + ss : ss >= -128 ? (Sj[vj++] = 208, Sj[vj++] = ss + 256) : ss >= -32768 ? (Sj[vj++] = 209, Wj.setInt16(vj, ss), vj += 2) : (Sj[vj++] = 210, Wj.setInt32(vj, ss), vj += 4);
            else {
              let ds;
              if ((ds = this.useFloat32) > 0 && ss < 4294967296 && ss >= -2147483648) {
                let xs;
                if (Sj[vj++] = 202, Wj.setFloat32(vj, ss), ds < 4 || ((xs = ss * Xj[(127 & Sj[vj]) << 1 | Sj[vj + 1] >> 7]) | 0) === xs) return void(vj += 4);
                vj--
              }
              Sj[vj++] = 203, Wj.setFloat64(vj, ss), vj += 8
            } else if ("object" === fs || "function" === fs)
              if (ss) {
                if (Bs) {
                  let xs = Bs.get(ss);
                  if (xs) {
                    if (!xs.id) {
                      let ss = Bs.idsToInsert || (Bs.idsToInsert = []);
                      xs.id = ss.push(xs)
                    }
                    return Sj[vj++] = 214, Sj[vj++] = 112, Wj.setUint32(vj, xs.id), void(vj += 4)
                  }
                  Bs.set(ss, {
                    offset: vj - ds
                  })
                }
                let Gs = ss.constructor;
                if (Gs === Object) Rs(ss);
                else if (Gs === Array) Os(ss);
                else if (Gs === Map)
                  if (this.mapAsEmptyObject) Sj[vj++] = 128;
                  else {
                    (xs = ss.size) < 16 ? Sj[vj++] = 128 | xs : xs < 65536 ? (Sj[vj++] = 222, Sj[vj++] = xs >> 8, Sj[vj++] = 255 & xs) : (Sj[vj++] = 223, Wj.setUint32(vj, xs), vj += 4);
                    for (let [ds, xs] of ss) ps(ds), ps(xs)
                  }
                else {
                  for (let ds = 0, xs = Vj.length; ds < xs; ds++) {
                    if (ss instanceof Fj[ds]) {
                      let xs = Vj[ds];
                      if (xs.write) {
                        xs.type && (Sj[vj++] = 212, Sj[vj++] = xs.type, Sj[vj++] = 0);
                        let ds = xs.write.call(this, ss);
                        return void(ds === ss ? Array.isArray(ss) ? Os(ss) : Rs(ss) : ps(ds))
                      }
                      let fs, Bs = Sj,
                        Gs = Wj,
                        Ys = vj;
                      Sj = null;
                      try {
                        fs = xs.pack.call(this, ss, (ss => (Sj = Bs, Bs = null, vj += ss, vj > cj && Ss(vj), {
                          target: Sj,
                          targetView: Wj,
                          position: vj - ss
                        })), ps)
                      } finally {
                        Bs && (Sj = Bs, Wj = Gs, vj = Ys, cj = Sj.length - 10)
                      }
                      return void(fs && (fs.length + vj > cj && Ss(fs.length + vj), vj = zj(fs, Sj, vj, xs.type)))
                    }
                  }
                  if (Array.isArray(ss)) Os(ss);
                  else {
                    if (ss.toJSON) {
                      const ds = ss.toJSON();
                      if (ds !== ss) return ps(ds)
                    }
                    if ("function" === fs) return ps(this.writeFunction && this.writeFunction(ss));
                    Rs(ss)
                  }
                }
              } else Sj[vj++] = 192;
            else if ("boolean" === fs) Sj[vj++] = ss ? 195 : 194;
            else if ("bigint" === fs) {
              if (ss < BigInt(1) << BigInt(63) && ss >= -(BigInt(1) << BigInt(63))) Sj[vj++] = 211, Wj.setBigInt64(vj, ss);
              else if (ss < BigInt(1) << BigInt(64) && ss > 0) Sj[vj++] = 207, Wj.setBigUint64(vj, ss);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return ps(ss.toString());
                  if (this.useBigIntExtension && ss < BigInt(2) ** BigInt(1023) && ss > -(BigInt(2) ** BigInt(1023))) {
                    Sj[vj++] = 199, vj++, Sj[vj++] = 66;
                    let ds, xs = [];
                    do {
                      let fs = ss & BigInt(255);
                      ds = (fs & BigInt(128)) === (ss < BigInt(0) ? BigInt(128) : BigInt(0)), xs.push(fs), ss >>= BigInt(8)
                    } while (ss !== BigInt(0) && ss !== BigInt(-1) || !ds);
                    Sj[vj - 2] = xs.length;
                    for (let ss = xs.length; ss > 0;) Sj[vj++] = Number(xs[--ss]);
                    return
                  }
                  throw new RangeError(ss + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Sj[vj++] = 203, Wj.setFloat64(vj, Number(ss))
              }
              vj += 8
            } else {
              if ("undefined" !== fs) throw new Error("Unknown type: " + fs);
              this.encodeUndefinedAsNil ? Sj[vj++] = 192 : (Sj[vj++] = 212, Sj[vj++] = 0, Sj[vj++] = 0)
            }
          },
          us = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ss => {
            let ds;
            if (this.skipValues) {
              ds = [];
              for (let xs in ss) "function" === typeof ss.hasOwnProperty && !ss.hasOwnProperty(xs) || this.skipValues.includes(ss[xs]) || ds.push(xs)
            } else ds = Object.keys(ss);
            let xs, fs = ds.length;
            if (fs < 16 ? Sj[vj++] = 128 | fs : fs < 65536 ? (Sj[vj++] = 222, Sj[vj++] = fs >> 8, Sj[vj++] = 255 & fs) : (Sj[vj++] = 223, Wj.setUint32(vj, fs), vj += 4), this.coercibleKeyAsNumber)
              for (let Bs = 0; Bs < fs; Bs++) {
                xs = ds[Bs];
                let fs = Number(xs);
                ps(isNaN(fs) ? xs : fs), ps(ss[xs])
              } else
                for (let Bs = 0; Bs < fs; Bs++) ps(xs = ds[Bs]), ps(ss[xs])
          } : ss => {
            Sj[vj++] = 222;
            let xs = vj - ds;
            vj += 2;
            let fs = 0;
            for (let ds in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(ds)) && (ps(ds), ps(ss[ds]), fs++);
            if (fs > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Sj[xs++ + ds] = fs >> 8, Sj[xs + ds] = 255 & fs
          },
          gs = !1 === this.useRecords ? us : ss.progressiveRecords && !Ns ? ss => {
            let xs, Bs, Gs = fs.transitions || (fs.transitions = Object.create(null)),
              Ys = vj++ - ds;
            for (let Xs in ss)
              if ("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(Xs)) {
                if (xs = Gs[Xs], xs) Gs = xs;
                else {
                  let rs = Object.keys(ss),
                    Es = Gs;
                  Gs = fs.transitions;
                  let qs = 0;
                  for (let ss = 0, ds = rs.length; ss < ds; ss++) {
                    let ds = rs[ss];
                    xs = Gs[ds], xs || (xs = Gs[ds] = Object.create(null), qs++), Gs = xs
                  }
                  Ys + ds + 1 == vj ? (vj--, bs(Gs, rs, qs)) : Ws(Gs, rs, Ys, qs), Bs = !0, Gs = Es[Xs]
                }
                ps(ss[Xs])
              } if (!Bs) {
              let xs = Gs[yj];
              xs ? Sj[Ys + ds] = xs : Ws(Gs, Object.keys(ss), Ys, 0)
            }
          } : ss => {
            let ds, xs = fs.transitions || (fs.transitions = Object.create(null)),
              Bs = 0;
            for (let fs in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(fs)) && (ds = xs[fs], ds || (ds = xs[fs] = Object.create(null), Bs++), xs = ds);
            let Gs = xs[yj];
            Gs ? Gs >= 96 && Ns ? (Sj[vj++] = 96 + (31 & (Gs -= 96)), Sj[vj++] = Gs >> 5) : Sj[vj++] = Gs : bs(xs, xs.__keys__ || Object.keys(ss), Bs);
            for (let fs in ss)("function" !== typeof ss.hasOwnProperty || ss.hasOwnProperty(fs)) && ps(ss[fs])
          },
          es = "function" == typeof this.useRecords && this.useRecords,
          Rs = es ? ss => {
            es(ss) ? gs(ss) : us(ss)
          } : gs,
          Ss = ss => {
            let xs;
            if (ss > 16777216) {
              if (ss - ds > Rj) throw new Error("Packed buffer would be larger than maximum buffer size");
              xs = Math.min(Rj, 4096 * Math.round(Math.max((ss - ds) * (ss > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else xs = 1 + (Math.max(ss - ds << 2, Sj.length - 1) >> 12) << 12;
            let fs = new gj(xs);
            return Wj = fs.dataView || (fs.dataView = new DataView(fs.buffer, 0, xs)), ss = Math.min(ss, Sj.length), Sj.copy ? Sj.copy(fs, 0, ds, ss) : fs.set(Sj.slice(ds, ss)), vj -= ds, ds = 0, cj = fs.length - 10, Sj = fs
          },
          bs = (ss, ds, Bs) => {
            let Gs = fs.nextId;
            Gs || (Gs = 64), Gs < Ks && this.shouldShareStructure && !this.shouldShareStructure(ds) ? (Gs = fs.nextOwnId, Gs < ws || (Gs = Ks), fs.nextOwnId = Gs + 1) : (Gs >= ws && (Gs = Ks), fs.nextId = Gs + 1);
            let Ys = ds.highByte = Gs >= 96 && Ns ? Gs - 96 >> 5 : -1;
            ss[yj] = Gs, ss.__keys__ = ds, fs[Gs - 64] = ds, Gs < Ks ? (ds.isShared = !0, fs.sharedLength = Gs - 63, xs = !0, Ys >= 0 ? (Sj[vj++] = 96 + (31 & Gs), Sj[vj++] = Ys) : Sj[vj++] = Gs) : (Ys >= 0 ? (Sj[vj++] = 213, Sj[vj++] = 114, Sj[vj++] = 96 + (31 & Gs), Sj[vj++] = Ys) : (Sj[vj++] = 212, Sj[vj++] = 114, Sj[vj++] = Gs), Bs && (Vs += Fs * Bs), Ls.length >= qs && (Ls.shift()[yj] = 0), Ls.push(ss), ps(ds))
          },
          Ws = (ss, xs, fs, Bs) => {
            let Gs = Sj,
              Ys = vj,
              Xs = cj,
              rs = ds;
            Sj = bj, vj = 0, ds = 0, Sj || (bj = Sj = new gj(8192)), cj = Sj.length - 10, bs(ss, xs, Bs), bj = Sj;
            let Es = vj;
            if (Sj = Gs, vj = Ys, cj = Xs, ds = rs, Es > 1) {
              let ss = vj + Es - 1;
              ss > cj && Ss(ss);
              let xs = fs + ds;
              Sj.copyWithin(xs + Es, xs + 1, vj), Sj.set(bj.slice(0, Es), xs), vj = ss
            } else Sj[fs + ds] = bj[0]
          },
          cs = ss => {
            let Bs = Hj(ss, Sj, ds, vj, fs, Ss, ((ss, ds, fs) => {
              if (fs) return xs = !0;
              vj = ds;
              let Bs = Sj;
              return ps(ss), is(), Bs !== Sj ? {
                position: vj,
                targetView: Wj,
                target: Sj
              } : vj
            }), this);
            if (0 === Bs) return Rs(ss);
            vj = Bs
          }
      }
      useBuffer(ss) {
        Sj = ss, Wj = Sj.dataView || (Sj.dataView = new DataView(Sj.buffer, Sj.byteOffset, Sj.byteLength)), vj = 0
      }
      set position(ss) {
        vj = ss
      }
      get position() {
        return vj
      }
      set buffer(ss) {
        Sj = ss
      }
      get buffer() {
        return Sj
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Cj(ss, ds, xs, fs) {
      let Bs = ss.byteLength;
      if (Bs + 1 < 256) {
        var {
          target: Gs,
          position: Ys
        } = xs(4 + Bs);
        Gs[Ys++] = 199, Gs[Ys++] = Bs + 1
      } else if (Bs + 1 < 65536) {
        var {
          target: Gs,
          position: Ys
        } = xs(5 + Bs);
        Gs[Ys++] = 200, Gs[Ys++] = Bs + 1 >> 8, Gs[Ys++] = Bs + 1 & 255
      } else {
        var {
          target: Gs,
          position: Ys,
          targetView: Xs
        } = xs(7 + Bs);
        Gs[Ys++] = 201, Xs.setUint32(Ys, Bs + 1), Ys += 4
      }
      Gs[Ys++] = 116, Gs[Ys++] = ds, ss.buffer || (ss = new Uint8Array(ss)), Gs.set(new Uint8Array(ss.buffer, ss.byteOffset, ss.byteLength), Ys)
    }

    function Aj(ss, ds) {
      let xs = ss.byteLength;
      var fs, Bs;
      if (xs < 256) {
        var {
          target: fs,
          position: Bs
        } = ds(xs + 2);
        fs[Bs++] = 196, fs[Bs++] = xs
      } else if (xs < 65536) {
        var {
          target: fs,
          position: Bs
        } = ds(xs + 3);
        fs[Bs++] = 197, fs[Bs++] = xs >> 8, fs[Bs++] = 255 & xs
      } else {
        var {
          target: fs,
          position: Bs,
          targetView: Gs
        } = ds(xs + 5);
        fs[Bs++] = 198, Gs.setUint32(Bs, xs), Bs += 4
      }
      fs.set(ss, Bs)
    }

    function zj(ss, ds, xs, fs) {
      let Bs = ss.length;
      switch (Bs) {
        case 1:
          ds[xs++] = 212;
          break;
        case 2:
          ds[xs++] = 213;
          break;
        case 4:
          ds[xs++] = 214;
          break;
        case 8:
          ds[xs++] = 215;
          break;
        case 16:
          ds[xs++] = 216;
          break;
        default:
          Bs < 256 ? (ds[xs++] = 199, ds[xs++] = Bs) : Bs < 65536 ? (ds[xs++] = 200, ds[xs++] = Bs >> 8, ds[xs++] = 255 & Bs) : (ds[xs++] = 201, ds[xs++] = Bs >> 24, ds[xs++] = Bs >> 16 & 255, ds[xs++] = Bs >> 8 & 255, ds[xs++] = 255 & Bs)
      }
      return ds[xs++] = fs, ds.set(ss, xs), xs += Bs
    }

    function aj(ss, ds, xs) {
      if (Uj.length > 0) {
        Wj.setUint32(Uj.position + ss, vj + xs - Uj.position - ss), Uj.stringsPosition = vj - ss;
        let fs = Uj;
        Uj = null, ds(fs[0]), ds(fs[1])
      }
    }

    function lj(ss) {
      if (ss.Class) {
        if (!ss.pack && !ss.write) throw new Error("Extension has no pack or write function");
        if (ss.pack && !ss.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Fj.unshift(ss.Class), Vj.unshift(ss)
      }! function(ss) {
        ss.unpack ? Os[ss.type] = ss.unpack : Os[ss.type] = ss
      }(ss)
    }

    function oj(ss, ds) {
      return ss.isCompatible = ss => {
        let xs = !ss || (ds.lastNamedStructuresLength || 0) === ss.length;
        return xs || ds._mergeStructures(ss), xs
      }, ss
    }
    Fj = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, us], Vj = [{
      pack(ss, ds, xs) {
        let fs = ss.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ss.getMilliseconds()) && fs >= 0 && fs < 4294967296) {
          let {
            target: ss,
            targetView: xs,
            position: Bs
          } = ds(6);
          ss[Bs++] = 214, ss[Bs++] = 255, xs.setUint32(Bs, fs)
        } else if (fs > 0 && fs < 4294967296) {
          let {
            target: xs,
            targetView: Bs,
            position: Gs
          } = ds(10);
          xs[Gs++] = 215, xs[Gs++] = 255, Bs.setUint32(Gs, 4e6 * ss.getMilliseconds() + (fs / 1e3 / 4294967296 | 0)), Bs.setUint32(Gs + 4, fs)
        } else if (isNaN(fs)) {
          if (this.onInvalidDate) return ds(0), xs(this.onInvalidDate());
          let {
            target: ss,
            targetView: fs,
            position: Bs
          } = ds(3);
          ss[Bs++] = 212, ss[Bs++] = 255, ss[Bs++] = 255
        } else {
          let {
            target: xs,
            targetView: Bs,
            position: Gs
          } = ds(15);
          xs[Gs++] = 199, xs[Gs++] = 12, xs[Gs++] = 255, Bs.setUint32(Gs, 1e6 * ss.getMilliseconds()), Bs.setBigInt64(Gs + 4, BigInt(Math.floor(fs)))
        }
      }
    }, {
      pack(ss, ds, xs) {
        if (this.setAsEmptyObject) return ds(0), xs({});
        let fs = Array.from(ss),
          {
            target: Bs,
            position: Gs
          } = ds(this.moreTypes ? 3 : 0);
        this.moreTypes && (Bs[Gs++] = 212, Bs[Gs++] = 115, Bs[Gs++] = 0), xs(fs)
      }
    }, {
      pack(ss, ds, xs) {
        let {
          target: fs,
          position: Bs
        } = ds(this.moreTypes ? 3 : 0);
        this.moreTypes && (fs[Bs++] = 212, fs[Bs++] = 101, fs[Bs++] = 0), xs([ss.name, ss.message, ss.cause])
      }
    }, {
      pack(ss, ds, xs) {
        let {
          target: fs,
          position: Bs
        } = ds(this.moreTypes ? 3 : 0);
        this.moreTypes && (fs[Bs++] = 212, fs[Bs++] = 120, fs[Bs++] = 0), xs([ss.source, ss.flags])
      }
    }, {
      pack(ss, ds) {
        this.moreTypes ? Cj(ss, 16, ds) : Aj(uj ? Buffer.from(ss) : new Uint8Array(ss), ds)
      }
    }, {
      pack(ss, ds) {
        let xs = ss.constructor;
        xs !== ej && this.moreTypes ? Cj(ss, fj.indexOf(xs.name), ds) : Aj(ss, ds)
      }
    }, {
      pack(ss, ds) {
        let {
          target: xs,
          position: fs
        } = ds(1);
        xs[fs] = 193
      }
    }];
    let mj = new Zj({
      useRecords: !1
    });
    const Ij = mj.pack,
      Qj = mj.pack,
      kj = Zj,
      {
        NEVER: Pj,
        ALWAYS: nj,
        DECIMAL_ROUND: Mj,
        DECIMAL_FIT: tj
      } = wj,
      hj = 512,
      Dj = 1024,
      sd = 2048;
    const jd = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ss || "object" !== typeof ss) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const xs = new cs(ds);
        let fs;
        const Bs = ss => {
          let ds;
          fs && (ss = Buffer.concat([fs, ss]), fs = void 0);
          try {
            ds = xs.unpackMultiple(ss)
          } catch (Bs) {
            if (!Bs.incomplete) throw Bs;
            fs = ss.slice(Bs.lastPosition), ds = Bs.values
          }
          return ds
        };
        return "function" === typeof ss[Symbol.iterator] ? function*() {
          for (const ds of ss) yield* Bs(ds)
        }() : "function" === typeof ss[Symbol.asyncIterator] ? async function*() {
          for await (const ds of ss) yield* Bs(ds)
        }(): void 0
      },
      dd = function(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ss && "object" === typeof ss) {
          if ("function" === typeof ss[Symbol.iterator]) return function*(ss, ds) {
            const xs = new Zj(ds);
            for (const fs of ss) yield xs.pack(fs)
          }(ss, ds);
          if ("function" === typeof ss.then || "function" === typeof ss[Symbol.asyncIterator]) return async function*(ss, ds) {
            const xs = new Zj(ds);
            for await (const fs of ss) yield xs.pack(fs)
          }(ss, ds);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      xd = !1,
      fd = !0
  },
  11229: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      $changes: () => Vs,
      $childType: () => Fs,
      $decoder: () => qs,
      $deleteByIndex: () => ws,
      $encoder: () => Es,
      $filter: () => Ns,
      $getByIndex: () => Ks,
      $numFields: () => Ws,
      $refId: () => Xs,
      $track: () => rs,
      $values: () => gs,
      ArraySchema: () => Bx,
      Callbacks: () => Bf,
      ChangeTree: () => Ud,
      CollectionSchema: () => Xx,
      Decoder: () => hx,
      Encoder: () => Px,
      FieldBuilder: () => qx,
      MapSchema: () => Yx,
      Metadata: () => Mj,
      OPERATION: () => Bs,
      Reflection: () => df,
      ReflectionField: () => sf,
      ReflectionType: () => jf,
      Root: () => yx,
      Schema: () => Ux,
      SetSchema: () => rx,
      StateCallbackStrategy: () => Jf,
      StateView: () => ax,
      StreamSchema: () => Ex,
      TypeContext: () => oj,
      createPool: () => Yf,
      decode: () => pj,
      decodeKeyValueOperation: () => sx,
      decodeSchemaOperation: () => Dd,
      defineCustomTypes: () => Rj,
      defineTypes: () => cx,
      deprecated: () => bx,
      dumpChanges: () => vx,
      encode: () => xj,
      encodeArray: () => od,
      encodeIndexedEntry: () => zd,
      encodeKeyValueOperation: () => ld,
      encodeMapEntry: () => Ad,
      encodeSchemaOperation: () => Cd,
      SK: () => ix,
      fullStateOnly: () => gx,
      getDecoderStateCallbacks: () => xf,
      getEncodeDescriptor: () => dd,
      getRawChangesCallback: () => ff,
      isBuilder: () => Nx,
      patchOnly: () => ux,
      registerType: () => ej,
      schema: () => Hx,
      t: () => Vx,
      type: () => ex,
      unreliable: () => px,
      view: () => Ox
    });
    const fs = 255;
    var Bs;

    function Gs(ss) {
      Object.defineProperty(ss, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ss) {
      ss[ss.ADD = 128] = "ADD", ss[ss.REPLACE = 0] = "REPLACE", ss[ss.DELETE = 64] = "DELETE", ss[ss.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ss[ss.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ss[ss.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ss[ss.CLEAR = 10] = "CLEAR", ss[ss.REVERSE = 15] = "REVERSE", ss[ss.MOVE = 32] = "MOVE", ss[ss.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ss[ss.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Bs || (Bs = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Ys = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ss = "colyseus.symbolRegistry",
        ds = Ys[ss] || (Ys[ss] = Object.create(null));
      Symbol.for = function(ss) {
        return ds[ss] || (ds[ss] = Symbol(ss))
      }, Symbol.keyFor = function(ss) {
        for (const xs in ds)
          if (ds[xs] === ss) return xs
      }
    }
    const Xs = Symbol.for("$refId"),
      rs = "~track",
      Es = "~encoder",
      qs = "~decoder",
      Ns = "~filter",
      Ks = "~getByIndex",
      ws = "~deleteByIndex",
      Ls = "~resyncPrune",
      Vs = Symbol.for("$changes"),
      Fs = Symbol.for("$childType"),
      is = Symbol.for("$proxyTarget"),
      Os = "~onEncodeEnd",
      ps = "~reset",
      us = "~onDecodeEnd",
      gs = Symbol.for("$values"),
      es = "~builder",
      Rs = "~descriptors",
      Ss = "~__encodeDescriptor",
      bs = "~encoders",
      Ws = "~__numFields",
      cs = "~__refTypeFieldIndexes",
      Hs = "~__viewFieldIndexes",
      vs = "$__fieldIndexesByViewTag",
      Us = "~__unreliableFieldIndexes",
      Ts = "~__patchOnlyFieldIndexes",
      ys = "~__fullSyncSkipIndexes",
      Zs = "~__fullStateOnlyFieldIndexes",
      Cs = "~__streamFieldIndexes",
      As = "~__streamPriorities";
    let zs;
    try {
      zs = new TextEncoder
    } catch (Xf) {}
    const as = new ArrayBuffer(8),
      ls = new Int32Array(as),
      os = new Float32Array(as),
      ms = new Float64Array(as),
      Is = new BigInt64Array(as),
      Qs = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ss, ds) {
        for (var xs = 0, fs = 0, Bs = 0, Gs = ss.length; Bs < Gs; Bs++)(xs = ss.charCodeAt(Bs)) < 128 ? fs += 1 : xs < 2048 ? fs += 2 : xs < 55296 || xs >= 57344 ? fs += 3 : (Bs++, fs += 4);
        return fs
      };

    function ks(ss, ds, xs) {
      for (var fs = 0, Bs = 0, Gs = ds.length; Bs < Gs; Bs++)(fs = ds.charCodeAt(Bs)) < 128 ? ss[xs.offset++] = fs : fs < 2048 ? (ss[xs.offset] = 192 | fs >> 6, ss[xs.offset + 1] = 128 | 63 & fs, xs.offset += 2) : fs < 55296 || fs >= 57344 ? (ss[xs.offset] = 224 | fs >> 12, ss[xs.offset + 1] = 128 | fs >> 6 & 63, ss[xs.offset + 2] = 128 | 63 & fs, xs.offset += 3) : (Bs++, fs = 65536 + ((1023 & fs) << 10 | 1023 & ds.charCodeAt(Bs)), ss[xs.offset] = 240 | fs >> 18, ss[xs.offset + 1] = 128 | fs >> 12 & 63, ss[xs.offset + 2] = 128 | fs >> 6 & 63, ss[xs.offset + 3] = 128 | 63 & fs, xs.offset += 4)
    }

    function Ps(ss, ds, xs) {
      ss[xs.offset++] = 255 & ds
    }

    function ns(ss, ds, xs) {
      ss[xs.offset++] = 255 & ds, ss[xs.offset++] = ds >> 8 & 255
    }

    function Ms(ss, ds, xs) {
      ss[xs.offset++] = 255 & ds, ss[xs.offset++] = ds >> 8 & 255
    }

    function ts(ss, ds, xs) {
      ss[xs.offset++] = 255 & ds, ss[xs.offset++] = ds >> 8 & 255, ss[xs.offset++] = ds >> 16 & 255, ss[xs.offset++] = ds >> 24 & 255
    }

    function hs(ss, ds, xs) {
      const fs = ds >> 24,
        Bs = ds >> 16,
        Gs = ds >> 8,
        Ys = ds;
      ss[xs.offset++] = 255 & Ys, ss[xs.offset++] = 255 & Gs, ss[xs.offset++] = 255 & Bs, ss[xs.offset++] = 255 & fs
    }

    function Ds(ss, ds, xs) {
      const fs = Math.floor(ds / Math.pow(2, 32));
      hs(ss, ds >>> 0, xs), hs(ss, fs, xs)
    }

    function sj(ss, ds, xs) {
      const fs = ds / Math.pow(2, 32) | 0;
      hs(ss, ds >>> 0, xs), hs(ss, fs, xs)
    }

    function jj(ss, ds, xs) {
      os[0] = ds, ts(ss, ls[0], xs)
    }

    function dj(ss, ds, xs) {
      ms[0] = ds, ts(ss, ls[0], xs), ts(ss, ls[1], xs)
    }
    const xj = {
        int8: Ps,
        uint8: function(ss, ds, xs) {
          ss[xs.offset++] = 255 & ds
        },
        int16: ns,
        uint16: Ms,
        int32: ts,
        uint32: hs,
        int64: Ds,
        uint64: sj,
        bigint64: function(ss, ds, xs) {
          Is[0] = BigInt.asIntN(64, ds), ts(ss, ls[0], xs), ts(ss, ls[1], xs)
        },
        biguint64: function(ss, ds, xs) {
          Is[0] = BigInt.asIntN(64, ds), ts(ss, ls[0], xs), ts(ss, ls[1], xs)
        },
        float32: jj,
        float64: dj,
        boolean: function(ss, ds, xs) {
          ss[xs.offset++] = ds ? 1 : 0
        },
        string: function(ss, ds, xs) {
          ds || (ds = "");
          let fs = Qs(ds, "utf8"),
            Bs = 0;
          if (fs < 32) ss[xs.offset++] = 160 | fs, Bs = 1;
          else if (fs < 256) ss[xs.offset++] = 217, ss[xs.offset++] = fs, Bs = 2;
          else if (fs < 65536) ss[xs.offset++] = 218, Ms(ss, fs, xs), Bs = 3;
          else {
            if (!(fs < 4294967296)) throw new Error("String too long");
            ss[xs.offset++] = 219, hs(ss, fs, xs), Bs = 5
          }
          return ks(ss, ds, xs), Bs + fs
        },
        number: function ss(ds, xs, fs) {
          return isNaN(xs) ? ss(ds, 0, fs) : isFinite(xs) ? xs !== (0 | xs) ? Math.abs(xs) <= 34028235e31 && (os[0] = xs, Math.abs(Math.abs(os[0]) - Math.abs(xs)) < 1e-4) ? (ds[fs.offset++] = 202, jj(ds, xs, fs), 5) : (ds[fs.offset++] = 203, dj(ds, xs, fs), 9) : xs >= 0 ? xs < 128 ? (ds[fs.offset++] = 255 & xs, 1) : xs < 256 ? (ds[fs.offset++] = 204, ds[fs.offset++] = 255 & xs, 2) : xs < 65536 ? (ds[fs.offset++] = 205, Ms(ds, xs, fs), 3) : xs < 4294967296 ? (ds[fs.offset++] = 206, hs(ds, xs, fs), 5) : (ds[fs.offset++] = 207, sj(ds, xs, fs), 9) : xs >= -32 ? (ds[fs.offset++] = 224 | xs + 32, 1) : xs >= -128 ? (ds[fs.offset++] = 208, Ps(ds, xs, fs), 2) : xs >= -32768 ? (ds[fs.offset++] = 209, ns(ds, xs, fs), 3) : xs >= -2147483648 ? (ds[fs.offset++] = 210, ts(ds, xs, fs), 5) : (ds[fs.offset++] = 211, Ds(ds, xs, fs), 9) : ss(ds, xs > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, fs)
        },
        utf8Write: ks,
        utf8Length: Qs
      },
      fj = new ArrayBuffer(8),
      Jj = new Int32Array(fj),
      Bj = new Float32Array(fj),
      Gj = new Float64Array(fj),
      Yj = new BigUint64Array(fj),
      Xj = new BigInt64Array(fj);

    function rj(ss, ds, xs) {
      xs > ss.length - ds.offset && (xs = ss.length - ds.offset);
      for (var fs = "", Bs = 0, Gs = ds.offset, Ys = ds.offset + xs; Gs < Ys; Gs++) {
        var Xs = ss[Gs];
        if (0 !== (128 & Xs))
          if (192 !== (224 & Xs))
            if (224 !== (240 & Xs)) {
              if (240 !== (248 & Xs)) {
                console.error("decode.utf8Read(): Invalid byte " + Xs + " at offset " + Gs + ". Skip to end of string: " + (ds.offset + xs));
                break
              }(Bs = (7 & Xs) << 18 | (63 & ss[++Gs]) << 12 | (63 & ss[++Gs]) << 6 | 63 & ss[++Gs]) >= 65536 ? (Bs -= 65536, fs += String.fromCharCode(55296 + (Bs >>> 10), 56320 + (1023 & Bs))) : fs += String.fromCharCode(Bs)
            } else fs += String.fromCharCode((15 & Xs) << 12 | (63 & ss[++Gs]) << 6 | 63 & ss[++Gs]);
        else fs += String.fromCharCode((31 & Xs) << 6 | 63 & ss[++Gs]);
        else fs += String.fromCharCode(Xs)
      }
      return ds.offset += xs, fs
    }

    function Ej(ss, ds) {
      return qj(ss, ds) << 24 >> 24
    }

    function qj(ss, ds) {
      return ss[ds.offset++]
    }

    function Nj(ss, ds) {
      return Kj(ss, ds) << 16 >> 16
    }

    function Kj(ss, ds) {
      return ss[ds.offset++] | ss[ds.offset++] << 8
    }

    function wj(ss, ds) {
      return ss[ds.offset++] | ss[ds.offset++] << 8 | ss[ds.offset++] << 16 | ss[ds.offset++] << 24
    }

    function Lj(ss, ds) {
      return wj(ss, ds) >>> 0
    }

    function Vj(ss, ds) {
      return Jj[0] = wj(ss, ds), Bj[0]
    }

    function Fj(ss, ds) {
      return Jj[0] = wj(ss, ds), Jj[1] = wj(ss, ds), Gj[0]
    }

    function ij(ss, ds) {
      const xs = Lj(ss, ds);
      return wj(ss, ds) * Math.pow(2, 32) + xs
    }

    function Oj(ss, ds) {
      const xs = Lj(ss, ds);
      return Lj(ss, ds) * Math.pow(2, 32) + xs
    }
    const pj = {
        utf8Read: rj,
        int8: Ej,
        uint8: qj,
        int16: Nj,
        uint16: Kj,
        int32: wj,
        uint32: Lj,
        float32: Vj,
        float64: Fj,
        int64: ij,
        uint64: Oj,
        bigint64: function(ss, ds) {
          return Jj[0] = wj(ss, ds), Jj[1] = wj(ss, ds), Xj[0]
        },
        biguint64: function(ss, ds) {
          return Jj[0] = wj(ss, ds), Jj[1] = wj(ss, ds), Yj[0]
        },
        boolean: function(ss, ds) {
          return qj(ss, ds) > 0
        },
        string: function(ss, ds) {
          const xs = ss[ds.offset++];
          let fs;
          return xs < 192 ? fs = 31 & xs : 217 === xs ? fs = qj(ss, ds) : 218 === xs ? fs = Kj(ss, ds) : 219 === xs && (fs = Lj(ss, ds)), rj(ss, ds, fs)
        },
        number: function(ss, ds) {
          const xs = ss[ds.offset++];
          return xs < 128 ? xs : 202 === xs ? Vj(ss, ds) : 203 === xs ? Fj(ss, ds) : 204 === xs ? qj(ss, ds) : 205 === xs ? Kj(ss, ds) : 206 === xs ? Lj(ss, ds) : 207 === xs ? Oj(ss, ds) : 208 === xs ? Ej(ss, ds) : 209 === xs ? Nj(ss, ds) : 210 === xs ? wj(ss, ds) : 211 === xs ? ij(ss, ds) : xs > 223 ? -1 * (255 - xs + 1) : void 0
        },
        stringCheck: function(ss, ds) {
          const xs = ss[ds.offset];
          return xs < 192 && xs > 160 || 217 === xs || 218 === xs || 219 === xs
        }
      },
      uj = {},
      gj = new Map;

    function ej(ss, ds) {
      ds.constructor && (Object.prototype.hasOwnProperty.call(ds, "constructor") && null == ds.constructor[Symbol.metadata] && Gs(ds.constructor), gj.set(ds.constructor, ss), uj[ss] = ds), ds.encode && (xj[ss] = ds.encode), ds.decode && (pj[ss] = ds.decode)
    }

    function Rj(ss) {
      for (const ds in ss) ej(ds, ss[ds]);
      return ss => ex(ss)
    }
    const Sj = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function bj() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Wj(ss) {
      return ss._stream ??= bj()
    }

    function cj(ss, ds, xs) {
      0 === ds.activeViews.size && Wj(ss).broadcastPending.add(xs)
    }

    function Hj(ss, ds, xs, fs) {
      const Gs = ss._stream;
      if (void 0 === Gs) return !0;
      let Ys = !1;
      return Gs.broadcastPending.delete(fs) ? Ys = !0 : Gs.sentBroadcast.delete(fs) && Gs.broadcastDeletes.add(fs), ds.forEachActiveView((ss => {
        const ds = Gs.pendingByView.get(ss.id);
        if (ds?.has(fs)) return ds.delete(fs), void(Ys = !0);
        const Xs = Gs.sentByView.get(ss.id);
        if (Xs?.has(fs)) {
          Xs.delete(fs);
          let ds = ss.changes.get(xs);
          void 0 === ds && (ds = new Map, ss.changes.set(xs, ds)), ds.set(fs, Bs.DELETE)
        }
      })), Ys
    }

    function vj(ss, ds) {
      const xs = ss._stream?.pendingByView;
      if (void 0 === xs) return !1;
      for (const [fs, Bs] of xs)
        if (Bs.size > 0 && void 0 !== ds.activeViews.get(fs)?.deref()) return !0;
      return !1
    }

    function Uj(ss) {
      const ds = ss._stream;
      return void 0 !== ds && (ds.broadcastPending.size > 0 || ds.broadcastDeletes.size > 0)
    }

    function Tj(ss, ds, xs) {
      const fs = Wj(ss);
      let Bs = fs.pendingByView.get(ds);
      void 0 === Bs && (Bs = new Set, fs.pendingByView.set(ds, Bs)), Bs.add(xs)
    }

    function yj(ss, ds) {
      const xs = ss._stream;
      void 0 !== xs && (xs.pendingByView.delete(ds), xs.sentByView.delete(ds), xs.priorityByView?.delete(ds))
    }
    const Zj = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Cj(ss) {
      if (null == ss || "object" !== typeof ss) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: ds,
        max: xs
      } = ss;
      if ("number" !== typeof ds || "number" !== typeof xs || !(xs > ds) || !Number.isFinite(ds) || !Number.isFinite(xs)) throw new Error(`t.quantized(): require finite min < max (got min=${ds}, max=${xs}).`);
      const fs = ss.bits ?? 16;
      if (8 !== fs && 16 !== fs && 32 !== fs) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${fs}).`);
      const Bs = ss.mode ?? "clamp";
      if ("clamp" !== Bs && "wrap" !== Bs) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Bs)}).`);
      const Gs = "wrap" === Bs,
        Ys = Math.pow(2, fs);
      return {
        min: ds,
        max: xs,
        bits: fs,
        wrap: Gs,
        wire: Zj[fs],
        range: xs - ds,
        span: Gs ? Ys : ds === -xs ? Ys - 2 : Ys - 1
      }
    }

    function Aj(ss) {
      return null !== ss && "object" === typeof ss && void 0 !== ss.quantized
    }

    function zj(ss, ds) {
      if (ss.wrap) {
        if (!Number.isFinite(ds)) return 0;
        const xs = ss.range;
        let fs = (ds - ss.min) % xs;
        fs < 0 && (fs += xs);
        const Bs = ss.span;
        return Math.floor(fs / xs * Bs + .5) % Bs
      }
      if (ds !== ds) return 0;
      const xs = ds < ss.min ? ss.min : ds > ss.max ? ss.max : ds;
      return Math.floor((xs - ss.min) / ss.range * ss.span + .5)
    }

    function aj(ss, ds) {
      return ss.min + ds / ss.span * ss.range
    }

    function lj(ss) {
      const ds = xj[ss.wire];
      return (xs, fs, Bs) => ds(xs, zj(ss, fs), Bs)
    }
    class oj {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ss) {
        const ds = Object.getPrototypeOf(ss);
        if (ds !== Ux) {
          let xs = oj.inheritedTypes.get(ds);
          xs || (xs = new Set, oj.inheritedTypes.set(ds, xs)), xs.add(ss)
        }
      }
      static cache(ss) {
        let ds = oj.cachedContexts.get(ss);
        return ds || (ds = new oj(ss), oj.cachedContexts.set(ss, ds)), ds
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ss) && (this.types[ds] = ss, null == ss[Symbol.metadata] && Mj.initialize(ss), this.schemas.set(ss, ds), !0)
      }
      getTypeId(ss) {
        return this.schemas.get(ss)
      }
      discoverTypes(ss) {
        if (!this.add(ss)) return;
        oj.inheritedTypes.get(ss)?.forEach((ss => {
          this.discoverTypes(ss)
        }));
        let ds = ss;
        for (;
          (ds = Object.getPrototypeOf(ds)) && ds !== Ux && ds !== Function.prototype;) this.discoverTypes(ds);
        const xs = ss[Symbol.metadata];
        (xs[Hs] || xs[Cs]) && (this.hasFilters = !0);
        for (const fs in xs) {
          const ss = xs[fs].type;
          if ("string" !== typeof ss && !Aj(ss))
            if ("function" === typeof ss) this.discoverTypes(ss);
            else {
              const ds = Object.values(ss)[0];
              if ("string" === typeof ds) continue;
              this.discoverTypes(ds)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function mj(ss) {
      const ds = Qj(ss);
      return ds ? {
        complexTypeKlass: uj[ds],
        childType: ss[ds]
      } : {
        complexTypeKlass: !1,
        childType: ss
      }
    }

    function Ij(ss, ds) {
      const xs = kj(ss),
        fs = Qj(xs),
        Bs = fs && Qj(xs[fs]);
      if (Bs) throw new Error(`${ds?`${ds}: `:""}@colyseus/schema: nested collections are not supported ("${fs}" of "${Bs}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Bs} in a Schema class.`);
      return xs
    }

    function Qj(ss) {
      return "object" === typeof ss && null !== ss ? Object.keys(ss).find((ss => void 0 !== uj[ss])) : void 0
    }

    function kj(ss) {
      if ("object" !== typeof ss || null === ss) return ss;
      if (Array.isArray(ss)) return {
        array: kj(ss[0])
      };
      const ds = function(ss) {
        const ds = Object.keys(ss),
          xs = ds.filter((ss => /\d+/.test(ss)));
        if (xs.length > 0 && xs.length === ds.length / 2 && ss[ss[xs[0]]] == xs[0]) return "number";
        if (ds.length > 0 && ds.every((ds => ss[ds] === ds))) return "string"
      }(ss);
      if (ds) return ds;
      if (Aj(ss)) return "string" === typeof ss.quantized.wire ? ss : {
        quantized: Cj(ss.quantized)
      };
      if (void 0 !== ss.type) return kj(ss.type);
      const xs = Qj(ss);
      return xs && (ss[xs] = kj(ss[xs])), ss
    }
    const Pj = [cs, Us, Ts, ys, Zs, Cs, bs];

    function nj(ss, ds, xs) {
      ss[ds] || Object.defineProperty(ss, ds, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ss[ds].push(xs)
    }
    const Mj = {
        addField(ss, ds, xs, fs, Bs) {
          if (ds >= 63) throw new Error(`Can't define field '${xs}'.\nSchema instances may only have up to 63 fields.`);
          ss[ds] = Object.assign(ss[ds] || {}, {
            type: fs,
            index: ds,
            name: xs
          }), Object.defineProperty(ss, Rs, {
            value: ss[Rs] || {},
            enumerable: !1,
            configurable: !0
          }), ss[Rs][xs] = Bs || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ss, Ws, {
            value: ds,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ss, xs, {
            value: ds,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ss[ds].type || Aj(ss[ds].type) || (void 0 === ss[cs] && Object.defineProperty(ss, cs, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ss[cs].push(ds));
          const Gs = ss[ds].type;
          if (Gs && "object" === typeof Gs && void 0 !== Gs.stream) {
            if (void 0 !== Gs.array) throw new Error(Sj);
            ss[ds].stream = !0, ss[Cs] || Object.defineProperty(ss, Cs, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ss[Cs].includes(ds) || ss[Cs].push(ds);
            const Bs = fs?.priority;
            "function" === typeof Bs && Mj.setStreamPriority(ss, xs, Bs)
          }
        },
        setTag(ss, ds, xs) {
          const fs = ss[ds];
          if (ss[fs].tag = xs, ss[Hs] || (Object.defineProperty(ss, Hs, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ss, vs, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ss[Hs].push(fs), xs < 0) ss[vs][xs] || (ss[vs][xs] = []), ss[vs][xs].push(fs);
          else
            for (let Bs = xs; Bs > 0; Bs &= Bs - 1) {
              const ds = Bs & -Bs;
              ss[vs][ds] || (ss[vs][ds] = []), ss[vs][ds].push(fs)
            }
        },
        setUnreliable(ss, ds) {
          const xs = ss[ds];
          if ("string" !== typeof ss[xs].type) throw new Error(`@unreliable cannot be applied to ref-type field "${ds}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ss[xs].unreliable = !0, ss[Us] || Object.defineProperty(ss, Us, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[Us].push(xs)
        },
        setPatchOnly(ss, ds) {
          const xs = ss[ds];
          if (ss[xs].fullStateOnly) throw new Error(`field "${ds}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ss[xs].patchOnly = !0, nj(ss, Ts, xs), nj(ss, ys, xs)
        },
        setDeprecated(ss, ds) {
          const xs = ss[ds];
          ss[xs].deprecated = !0, nj(ss, ys, xs), Object.defineProperty(ss, xs, {
            value: ss[xs],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ss, ds) {
          const xs = ss[ds];
          if (ss[xs].patchOnly) throw new Error(`field "${ds}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ss[xs].fullStateOnly = !0, nj(ss, Zs, xs)
        },
        setStream(ss, ds) {
          const xs = ss[ds];
          ss[xs].stream = !0, ss[Cs] || Object.defineProperty(ss, Cs, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[Cs].push(xs)
        },
        setStreamPriority(ss, ds, xs) {
          const fs = ss[ds];
          ss[As] || Object.defineProperty(ss, As, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ss[As][fs] = xs
        },
        getStreamPriority: (ss, ds) => ss?.[As]?.[ds],
        defineField(ss, ds, xs, fs, Bs) {
          const Gs = Ij(Bs, `${ss.name}.${fs}`),
            {
              complexTypeKlass: Ys,
              childType: Xs
            } = mj(Gs);
          Mj.addField(ds, xs, fs, Gs, Sx(fs, xs, Xs, Ys)), ds[Rs][fs] && Object.defineProperty(ss.prototype, fs, ds[Rs][fs]), ("string" === typeof Gs || Aj(Gs)) && (ds[bs] || Object.defineProperty(ds, bs, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ds[bs][xs] = "string" === typeof Gs ? xj[Gs] : lj(Gs.quantized))
        },
        setFields(ss, ds) {
          const xs = ss.prototype.constructor;
          oj.register(xs);
          const fs = Object.getPrototypeOf(xs),
            Bs = fs && fs[Symbol.metadata],
            Gs = Mj.initialize(xs);
          xs[rs] || (xs[rs] = Ux[rs]), xs[Es] || (xs[Es] = Ux[Es]), xs[qs] || (xs[qs] = Ux[qs]), xs.prototype.toJSON || (xs.prototype.toJSON = Ux.prototype.toJSON);
          let Ys = Gs[Ws] ?? (Bs && Bs[Ws]) ?? -1;
          Ys++, Gs[bs] || Object.defineProperty(Gs, bs, {
            value: Bs?.[bs] ? [...Bs[bs]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Xs in ds) {
            if (void 0 !== Gs[Xs]) throw new Error(`@colyseus/schema: Duplicate '${Xs}' definition on '${xs.name||"(anonymous)"}'.`);
            Mj.defineField(xs, Gs, Ys, Xs, ds[Xs]), Ys++
          }
          return ss
        },
        isDeprecated: (ss, ds) => !0 === ss[ds].deprecated,
        initialize(ss) {
          const ds = Object.getPrototypeOf(ss),
            xs = ds[Symbol.metadata];
          let fs = ss[Symbol.metadata] ?? Object.create(null);
          if (ds !== Ux && fs === xs && (fs = Object.create(null), xs)) {
            Object.setPrototypeOf(fs, xs), Object.defineProperty(fs, Ws, {
              value: xs[Ws],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== xs[Hs] && (Object.defineProperty(fs, Hs, {
              value: [...xs[Hs]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(fs, vs, {
              value: {
                ...xs[vs]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ss of Pj) {
              const ds = xs[ss];
              void 0 !== ds && Object.defineProperty(fs, ss, {
                value: [...ds],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(fs, Rs, {
              value: {
                ...xs[Rs]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ss, Symbol.metadata, {
            value: fs,
            writable: !1,
            configurable: !0
          }), fs
        },
        isValidInstance: ss => ss.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ss.constructor[Symbol.metadata], Ws),
        getFields(ss) {
          const ds = ss[Symbol.metadata],
            xs = {};
          for (let fs = 0; fs <= ds[Ws]; fs++) xs[ds[fs].name] = ds[fs].type;
          return xs
        },
        hasViewTagAtIndex: (ss, ds) => ss?.[Hs]?.includes(ds),
        hasUnreliableAtIndex: (ss, ds) => ss?.[Us]?.includes(ds),
        hasPatchOnlyAtIndex: (ss, ds) => ss?.[Ts]?.includes(ds),
        hasFullStateOnlyAtIndex: (ss, ds) => ss?.[Zs]?.includes(ds),
        hasStreamAtIndex: (ss, ds) => ss?.[Cs]?.includes(ds)
      },
      tj = (ss, ds, xs) => ss(ds, xs);
    class hj {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ss) {
        this.ops = new Uint8Array(Math.max(ss + 1, 1))
      }
      record(ss, ds) {
        const xs = this.ops[ss];
        0 === xs ? this.ops[ss] = ds : (xs === Bs.DELETE || xs === Bs.ADD && ds === Bs.DELETE_AND_ADD) && (this.ops[ss] = Bs.DELETE_AND_ADD), ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      recordDelete(ss, ds) {
        this.ops[ss] = ds, ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      recordRaw(ss, ds) {
        this.record(ss, ds)
      }
      operationAt(ss) {
        const ds = this.ops[ss];
        return 0 === ds ? void 0 : ds
      }
      setOperationAt(ss, ds) {
        this.ops[ss] = ds
      }
      forEach(ss) {
        this.forEachWithCtx(ss, tj)
      }
      forEachWithCtx(ss, ds) {
        let xs = this.dirtyLow,
          fs = this.dirtyHigh;
        const Bs = this.ops;
        for (; 0 !== xs;) {
          const fs = xs & -xs,
            Gs = 31 - Math.clz32(fs);
          xs ^= fs, ds(ss, Gs, Bs[Gs])
        }
        for (; 0 !== fs;) {
          const xs = fs & -fs,
            Gs = 31 - Math.clz32(xs) + 32;
          fs ^= xs, ds(ss, Gs, Bs[Gs])
        }
      }
      size() {
        return sd(this.dirtyLow) + sd(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Dj {
      hK = new Map;
      pureOps = [];
      record(ss, ds) {
        const xs = this.hK.get(ss);
        void 0 === xs ? this.hK.set(ss, ds) : (xs === Bs.DELETE || xs === Bs.ADD && ds === Bs.DELETE_AND_ADD) && this.hK.set(ss, Bs.DELETE_AND_ADD)
      }
      recordDelete(ss, ds) {
        this.hK.set(ss, ds)
      }
      recordRaw(ss, ds) {
        this.hK.set(ss, ds)
      }
      recordPure(ss) {
        this.pureOps.push([this.hK.size, ss])
      }
      operationAt(ss) {
        return this.hK.get(ss)
      }
      setOperationAt(ss, ds) {
        this.hK.has(ss) && this.hK.set(ss, ds)
      }
      forEach(ss) {
        this.forEachWithCtx(ss, tj)
      }
      forEachWithCtx(ss, ds) {
        const xs = this.pureOps;
        if (xs.length > 0) {
          let fs = 0,
            Bs = 0;
          for (const [Gs, Ys] of this.hK) {
            for (; fs < xs.length && xs[fs][0] <= Bs;) {
              const Bs = xs[fs++][1];
              ds(ss, -Bs, Bs)
            }
            ds(ss, Gs, Ys), Bs++
          }
          for (; fs < xs.length;) {
            const Bs = xs[fs++][1];
            ds(ss, -Bs, Bs)
          }
        } else
          for (const [fs, Bs] of this.hK) ds(ss, fs, Bs)
      }
      size() {
        return this.hK.size + this.pureOps.length
      }
      has() {
        return this.hK.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.hK.clear(), this.pureOps.length = 0
      }
      shift(ss) {
        const ds = new Map;
        for (const [xs, fs] of this.hK) ds.set(xs + ss, fs);
        this.hK = ds
      }
    }

    function sd(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }

    function jd(ss) {
      if (void 0 === ss) return 0;
      let ds = 0;
      for (let xs = 0, fs = ss.length; xs < fs; xs++) {
        const fs = ss[xs];
        fs < 32 && (ds |= 1 << fs)
      }
      return ds
    }

    function dd(ss) {
      const ds = ss.constructor;
      if (Object.prototype.hasOwnProperty.call(ds, Ss)) return ds[Ss];
      const xs = ds[Symbol.metadata],
        fs = Mj.isValidInstance(ss),
        Bs = (xs?.[Hs]?.length ?? 0) > 0,
        Gs = function(ss) {
          const ds = [],
            xs = [],
            fs = [],
            Bs = [],
            Gs = ss?.[Ws];
          if (void 0 === Gs) return {
            names: ds,
            types: xs,
            tags: fs,
            encoders: Bs
          };
          const Ys = ss[bs];
          for (let Xs = 0; Xs <= Gs; Xs++) {
            const Gs = ss[Xs];
            void 0 !== Gs ? (ds[Xs] = Gs.name, xs[Xs] = Gs.type, fs[Xs] = Gs.tag, Bs[Xs] = Ys?.[Xs]) : (ds[Xs] = void 0, xs[Xs] = void 0, fs[Xs] = void 0, Bs[Xs] = void 0)
          }
          return {
            names: ds,
            types: xs,
            tags: fs,
            encoders: Bs
          }
        }(xs),
        Ys = fs && !Bs ? void 0 : ds[Ns],
        Xs = {
          encoder: ds[Es],
          filter: Ys,
          metadata: xs,
          isSchema: fs,
          filterBitmask: fs ? jd(xs?.[Hs]) : 0,
          hasAnyFullStateOnly: (xs?.[Zs]?.length ?? 0) > 0,
          hasAnyUnreliable: (xs?.[Us]?.length ?? 0) > 0,
          hasAnyStream: (xs?.[Cs]?.length ?? 0) > 0,
          hasAnyView: Bs,
          fullStateOnlyBitmask: jd(xs?.[Zs]),
          unreliableBitmask: jd(xs?.[Us]),
          streamBitmask: jd(xs?.[Cs]),
          names: Gs.names,
          types: Gs.types,
          tags: Gs.tags,
          encoders: Gs.encoders
        };
      return Object.defineProperty(ds, Ss, {
        value: Xs,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Xs
    }

    function xd(ss, ds) {
      if (void 0 !== ss.parentRef && ds(ss.parentRef, ss._parentIndex)) return !0;
      for (let xs = ss.extraParents; void 0 !== xs; xs = xs.next)
        if (ds(xs.ref, xs.index)) return !0;
      return !1
    }
    const fd = (ss, ds) => {
        ss.isFieldUnreliable(ds) ? ss.ensureUnreliableRecorder().record(ds, Bs.ADD) : ss.record(ds, Bs.ADD)
      },
      Jd = (ss, ds) => ss(ds);

    function Bd(ss, ds, xs) {
      const fs = ss.refTarget;
      if (void 0 !== fs[Fs]) {
        if (ss.isPatchOnly) return;
        if (Array.isArray(fs.items)) {
          const ss = fs.items;
          for (let fs = 0, Bs = ss.length; fs < Bs; fs++) void 0 !== ss[fs] && xs(ds, fs)
        } else if (void 0 !== fs.journal)
          for (const [ss, Bs] of fs.journal.keyByIndex) fs.$items.has(Bs) && xs(ds, ss);
        else if (void 0 !== fs.$items)
          for (const ss of fs.$items.keys()) xs(ds, ss)
      } else {
        const Bs = ss.metadata;
        if (!Bs) return;
        const Gs = Bs[Ws] ?? -1,
          Ys = Bs[ys],
          Xs = ss.encDescriptor.names;
        for (let ss = 0; ss <= Gs; ss++) {
          const Bs = Xs[ss];
          if (void 0 === Bs) continue;
          if (Ys && Ys.includes(ss)) continue;
          const Gs = fs[Bs];
          void 0 !== Gs && null !== Gs && xs(ds, ss)
        }
      }
    }

    function Gd(ss, ds, xs, fs) {
      ! function(ss, ds, xs) {
        if (!ds) return;
        const fs = ds[Vs],
          Bs = !fs._isSchema;
        let Gs;
        Bs ? (ds = fs.parent, xs = fs.parentIndex, Gs = ds?.[Vs].metadata) : Gs = fs.metadata;
        const Ys = (Gs?.[Ts]?.includes(xs) ? bd : 0) | (Gs?.[Zs]?.includes(xs) ? Wd : 0),
          Xs = fs.flags & vd | Ys,
          rs = ss.flags;
        ss.flags = rs | Xs;
        Xs & ~rs & Wd && (ss.reset(), ss.unreliableRecorder?.reset());
        const Es = ss.root?.types;
        if (!Es?.hasFilters) return;
        const qs = Gs?.[Hs]?.includes(xs) ?? !1,
          Ns = Gs?.[Cs]?.includes(xs) ?? !1,
          Ks = fs.isFiltered || qs || Ns;
        if (ss.isFiltered = Ks, Ns && !Bs) {
          ss.isStreamCollection = !0;
          const ds = Wj(ss.ref);
          if (void 0 === ds.priority) {
            const ss = Mj.getStreamPriority(Gs, xs);
            void 0 !== ss && (ds.priority = ss)
          }
          ss.root?.registerStream(ss.ref)
        }
        if (Ks) {
          const ds = Xd(ss);
          ss.isVisibilitySharedWithParent = fs.isFiltered && ds && !Ns && (!qs || Bs && Gs[xs].tag !== Fx)
        }
      }(ss, ds, xs), ss.isFullStateOnly || (ss.has() && ss.root?.enqueueChangeTree(ss), ss.unreliableRecorder?.has() && ss.root?.enqueueUnreliable(ss), ss.has() || ss.unreliableRecorder?.has() || ss.root?.enqueueChangeTree(ss))
    }

    function Yd(ss) {
      const ds = ss.pendingFilterRefresh;
      for (let xs = 0; xs < ds.length; xs++) {
        const ss = ds[xs];
        0 !== (ss.flags & Hd) && rd(ss)
      }
      ds.length = 0
    }

    function Xd(ss) {
      return ss._isSchema || "string" !== typeof ss.refTarget[Fs]
    }

    function rd(ss) {
      ss.flags &= ~Hd;
      const ds = ss.root;
      if (void 0 === ds || void 0 === ss.parentRef) return;
      const xs = Xd(ss);
      let fs = wd(ss, ss.parentRef, ss._parentIndex, xs);
      for (let Gs = ss.extraParents; void 0 !== Gs && fs !== Kd; Gs = Gs.next) fs |= wd(ss, Gs.ref, Gs.index, xs);
      if (0 === fs) return;
      ss.isVisibilitySharedWithParent = 0 !== (fs & Nd);
      const Bs = 0 === (fs & qd);
      Bs !== ss.isFiltered && (ss.isFiltered = Bs, Bs || ss.isFullStateOnly || (ss.forEachLiveWithCtx(ss, fd), ss.has() && ds.enqueueChangeTree(ss), ss.unreliableRecorder?.has() && ds.enqueueUnreliable(ss)), ss.forEachChildWithCtx(ss, Ld))
    }
    const Ed = 1,
      qd = 2,
      Nd = 4,
      Kd = Ed | qd | Nd;

    function wd(ss, ds, xs, fs) {
      const Bs = ds[Vs];
      if (Bs.root !== ss.root || ! function(ss, ds, xs) {
          const fs = ds.refTarget;
          if (ds.isArray) {
            const ds = fs.items,
              Bs = ds[xs];
            if (void 0 !== Bs && Bs[Vs] === ss) return !0;
            for (let xs = 0, fs = ds.length; xs < fs; xs++) {
              const fs = ds[xs];
              if (void 0 !== fs && fs[Vs] === ss) return !0
            }
            return !1
          }
          const Bs = ds.getValue(xs);
          return void 0 !== Bs && Bs[Vs] === ss
        }(ss, Bs, xs)) return 0;
      Bs.flags & Hd && rd(Bs);
      let Gs = Ed;
      if (Bs._isSchema) {
        void 0 !== Bs.encDescriptor.tags[xs] || Bs.isFieldStream(xs) || (Bs.isFiltered ? fs && (Gs |= Nd) : Gs |= qd)
      } else if (Bs.isFiltered) {
        if (fs && !Bs.isStreamCollection) {
          const ss = Bs.parent?.[Vs];
          (ss?._isSchema ? ss.encDescriptor.tags[Bs.parentIndex] : void 0) !== Fx && (Gs |= Nd)
        }
      } else Gs |= qd;
      return Gs
    }
    const Ld = (ss, ds, xs) => {
      rd(ds)
    };

    function Vd(ss, ds, xs, fs) {
      if (ss.addParent(ds, fs), !xs) return;
      const Bs = xs.add(ss);
      xs !== ss.root && (ss.root = xs, Gd(ss, ds, fs));
      const Gs = ds?.[Vs];
      if (void 0 !== Gs && void 0 !== Gs.subscribedViews && void 0 !== ds[Fs] && function(ss, ds, xs, fs) {
          const Bs = ss.subscribedViews;
          if (void 0 === Bs) return;
          const Gs = ss.isStreamCollection,
            Ys = Gs ? ss.ref : void 0,
            Xs = Gs ? void 0 : xs[Vs];
          for (let rs = 0, Es = Bs.length; rs < Es; rs++) {
            let ss = Bs[rs];
            for (; 0 !== ss;) {
              const xs = ss & -ss;
              ss ^= xs;
              const Es = 32 * rs + (31 - Math.clz32(xs)),
                qs = fs.activeViews.get(Es),
                Ns = qs?.deref();
              void 0 !== Ns ? Gs ? Tj(Ys, Es, ds) : void 0 !== Xs && Ns.markVisible(Xs) : Bs[rs] &= ~xs
            }
          }
        }(Gs, fs, ss.ref, xs), Bs) {
        let ds = ud[gd];
        void 0 === ds && (ds = {
          parentRef: void 0,
          root: void 0
        }, ud[gd] = ds), ds.parentRef = ss.ref, ds.root = xs, gd++, Od(ss, ds, ed), gd--
      }
    }

    function Fd(ss, ds, xs) {
      ss(ds, xs)
    }

    function Od(ss, ds, xs) {
      const fs = ss.refTarget;
      if (fs[Fs]) {
        if ("string" !== typeof fs[Fs]) {
          const ss = fs.items;
          if (void 0 !== ss)
            for (let fs = 0, Bs = ss.length; fs < Bs; fs++) {
              const Bs = ss[fs];
              Bs && xs(ds, Bs[Vs], fs)
            } else {
              const ss = fs.$items,
                Bs = fs._collectionIndexes;
              for (const fs of ss.keys()) {
                const Gs = ss.get(fs);
                Gs && xs(ds, Gs[Vs], Bs?.[fs] ?? fs)
              }
            }
        }
      } else {
        const Bs = ss.metadata,
          Gs = Bs?.[cs];
        if (!Gs) return;
        const Ys = ss.encDescriptor.names;
        for (let ss = 0, Xs = Gs.length; ss < Xs; ss++) {
          const Bs = Gs[ss],
            Xs = fs[Ys[Bs]];
          Xs && xs(ds, Xs[Vs], Bs)
        }
      }
    }

    function pd(ss, ds, xs) {
      ds.root !== ss ? ds.setRoot(ss) : ss.add(ds)
    }
    const ud = [];
    let gd = 0;

    function ed(ss, ds, xs) {
      if (ds.root === ss.root) return ss.root.add(ds), void ss.root.moveNextToParent(ds);
      ds.setParent(ss.parentRef, ss.root, xs)
    }

    function Rd(ss, ds, xs) {
      const fs = (3 & xs) << 3;
      return xs < 4 ? ss >>> fs & 255 : ds >>> fs & 255
    }
    const Sd = (ss, ds, xs) => ss(ds, xs);
    const bd = 16,
      Wd = 32,
      cd = 128,
      Hd = 256,
      vd = bd | Wd;
    class Ud {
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
        return 0 !== (this.flags & bd)
      }
      set isPatchOnly(ss) {
        this.flags = ss ? this.flags | bd : this.flags & ~bd
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Wd)
      }
      set isFullStateOnly(ss) {
        this.flags = ss ? this.flags | Wd : this.flags & ~Wd
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ss) {
        this.flags = ss ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & cd)
      }
      set needsRestage(ss) {
        this.flags = ss ? this.flags | cd : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new hj(this.metadata?.[Ws] ?? 0) : new Dj), this.unreliableRecorder
      }
      isFieldUnreliable(ss) {
        const ds = this.encDescriptor;
        return !!ds.hasAnyUnreliable && (ss < 32 ? 0 !== (ds.unreliableBitmask & 1 << ss) : Mj.hasUnreliableAtIndex(this.metadata, ss))
      }
      isFieldFullStateOnly(ss) {
        if (this.isFullStateOnly) return !0;
        const ds = this.encDescriptor;
        return !!ds.hasAnyFullStateOnly && (ss < 32 ? 0 !== (ds.fullStateOnlyBitmask & 1 << ss) : Mj.hasFullStateOnlyAtIndex(this.metadata, ss))
      }
      isFieldStream(ss) {
        const ds = this.encDescriptor;
        return !!ds.hasAnyStream && (ss < 32 ? 0 !== (ds.streamBitmask & 1 << ss) : Mj.hasStreamAtIndex(this.metadata, ss))
      }
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        this.ref = ss, this.refTarget = ds;
        const xs = dd(ss);
        this.encDescriptor = xs, this.metadata = xs.metadata;
        const fs = xs.isSchema;
        if (this._isSchema = fs, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, fs) {
          const ss = this.metadata?.[Ws] ?? 0;
          ss > 7 && (this.ops = new Uint8Array(ss + 1))
        } else this.collDirty = new Map
      }
      _opAt(ss) {
        const ds = this.ops;
        if (void 0 !== ds) return ds[ss];
        const xs = (3 & ss) << 3;
        return ss < 4 ? this.opsLow >>> xs & 255 : this.opsHigh >>> xs & 255
      }
      _opPut(ss, ds) {
        const xs = this.ops;
        if (void 0 !== xs) return void(xs[ss] = ds);
        const fs = (3 & ss) << 3,
          Bs = ~(255 << fs);
        ss < 4 ? this.opsLow = this.opsLow & Bs | ds << fs : this.opsHigh = this.opsHigh & Bs | ds << fs
      }
      _markDirty(ss) {
        ss < 32 ? this.dirtyLow |= 1 << ss : this.dirtyHigh |= 1 << ss - 32
      }
      record(ss, ds) {
        if (this._isSchema) {
          const xs = this._opAt(ss);
          0 === xs ? this._opPut(ss, ds) : (xs === Bs.DELETE || xs === Bs.ADD && ds === Bs.DELETE_AND_ADD) && this._opPut(ss, Bs.DELETE_AND_ADD), this._markDirty(ss)
        } else {
          const xs = this.collDirty,
            fs = xs.get(ss);
          let Gs;
          Gs = void 0 === fs ? ds : fs === Bs.DELETE || fs === Bs.ADD && ds === Bs.DELETE_AND_ADD ? Bs.DELETE_AND_ADD : fs, xs.set(ss, Gs)
        }
      }
      recordDelete(ss, ds) {
        this._isSchema ? (this._opPut(ss, ds), this._markDirty(ss)) : this.collDirty.set(ss, ds)
      }
      recordRaw(ss, ds) {
        this._isSchema ? (this._opPut(ss, ds), this._markDirty(ss)) : this.collDirty.set(ss, ds)
      }
      recordPure(ss) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ss])
      }
      operationAt(ss) {
        if (this._isSchema) {
          const ds = this._opAt(ss);
          return 0 === ds ? void 0 : ds
        }
        return this.collDirty.get(ss)
      }
      setOperationAt(ss, ds) {
        if (this._isSchema) this._opPut(ss, ds);
        else {
          const xs = this.collDirty;
          xs.has(ss) && xs.set(ss, ds)
        }
      }
      forEach(ss) {
        this.forEachWithCtx(ss, Sd)
      }
      forEachWithCtx(ss, ds) {
        if (this._isSchema) {
          let xs = this.dirtyLow,
            fs = this.dirtyHigh;
          const Bs = this.ops;
          if (void 0 !== Bs) {
            for (; 0 !== xs;) {
              const fs = xs & -xs,
                Gs = 31 - Math.clz32(fs);
              xs ^= fs, ds(ss, Gs, Bs[Gs])
            }
            for (; 0 !== fs;) {
              const xs = fs & -fs,
                Gs = 31 - Math.clz32(xs) + 32;
              fs ^= xs, ds(ss, Gs, Bs[Gs])
            }
          } else {
            const fs = this.opsLow,
              Bs = this.opsHigh;
            for (; 0 !== xs;) {
              const Gs = xs & -xs,
                Ys = 31 - Math.clz32(Gs);
              xs ^= Gs, ds(ss, Ys, Rd(fs, Bs, Ys))
            }
          }
          return
        }
        const xs = this.collDirty,
          fs = this.collPureOps;
        if (void 0 !== fs && fs.length > 0) {
          let Bs = 0,
            Gs = 0;
          for (const [Ys, Xs] of xs) {
            for (; Bs < fs.length && fs[Bs][0] <= Gs;) {
              const xs = fs[Bs++][1];
              ds(ss, -xs, xs)
            }
            ds(ss, Ys, Xs), Gs++
          }
          for (; Bs < fs.length;) {
            const xs = fs[Bs++][1];
            ds(ss, -xs, xs)
          }
        } else
          for (const [Bs, Gs] of xs) ds(ss, Bs, Gs)
      }
      size() {
        return this._isSchema ? sd(this.dirtyLow) + sd(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(ss, ds) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const xs = this.collDirty,
          fs = new Map,
          Gs = !this.paused && !this.isFullStateOnly;
        if (ss > 0)
          for (const [Bs, Ys] of xs) Bs < ss && fs.set(Bs, Ys);
        if (Gs)
          for (let Ys = 0; Ys < ds; Ys++) fs.set(ss + Ys, Bs.ADD);
        for (const [Bs, Ys] of xs) Bs >= ss && fs.set(Bs + ds, Ys);
        this.collDirty = fs, Gs && this.root?.enqueueChangeTree(this)
      }
      removeAt(ss, ds) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const xs = this.collDirty,
          fs = ss + ds;
        let Bs = !1;
        for (const Ys of xs.keys())
          if (Ys >= fs) {
            Bs = !0;
            break
          } if (!Bs) {
          for (let ds = ss; ds < fs; ds++) xs.delete(ds);
          return
        }
        const Gs = new Map;
        for (const [Ys, Xs] of xs) Ys < ss ? Gs.set(Ys, Xs) : Ys >= fs && Gs.set(Ys - ds, Xs);
        this.collDirty = Gs
      }
      unshift(ss) {
        this.insertAt(0, ss)
      }
      setRoot(ss) {
        ! function(ss, ds) {
          ss.root = ds;
          const xs = ds.add(ss);
          Gd(ss, ss.parent, ss.parentIndex), xs && Od(ss, ds, pd)
        }(this, ss)
      }
      setParent(ss, ds, xs) {
        Vd(this, ss, ds, xs)
      }
      forEachChild(ss) {
        Od(this, ss, Fd)
      }
      forEachChildWithCtx(ss, ds) {
        Od(this, ss, ds)
      }
      forEachLive(ss) {
        Bd(this, ss, Jd)
      }
      forEachLiveWithCtx(ss, ds) {
        Bd(this, ss, ds)
      }
      operation(ss) {
        this.paused || this.isFullStateOnly || (this.recordPure(ss), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ss, ds, xs) {
        if (!this.paused && !this.isFieldFullStateOnly(ss)) {
          if (this.isFieldUnreliable(ss) && !this.isNew) {
            const fs = this.ensureUnreliableRecorder();
            return xs ? fs.recordRaw(ss, ds) : fs.record(ss, ds), void this.root?.enqueueUnreliable(this)
          }
          xs ? this.recordRaw(ss, ds) : this.record(ss, ds), this.root?.enqueueChangeTree(this)
        }
      }
      change(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs.ADD;
        this._routeAndRecord(ss, ds, !1)
      }
      indexedOperation(ss, ds) {
        this._routeAndRecord(ss, ds, !0)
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
        const ds = this.paused;
        this.paused = !0;
        try {
          return ss()
        } finally {
          this.paused = ds
        }
      }
      markDirty(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs.ADD;
        const xs = this.paused;
        this.paused = !1;
        try {
          this.change(ss, ds)
        } finally {
          this.paused = xs
        }
      }
      getValue(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[Ks](ss, ds)
      }
      delete(ss, ds) {
        if (void 0 === ss) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ss}'`)
          } catch (Xf) {
            console.warn(Xf)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ss)) return this.getValue(ss);
        const xs = this.isFieldUnreliable(ss) && !this.isNew;
        xs ? this.ensureUnreliableRecorder().recordDelete(ss, ds ?? Bs.DELETE) : this.recordDelete(ss, ds ?? Bs.DELETE);
        const fs = this.getValue(ss);
        return fs && fs[Vs] && this.root?.remove(fs[Vs]), xs ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), fs
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Os]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Os]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Os]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ss = ss => {
          if (ss < 0) return;
          const ds = this.getValue(ss);
          ds && ds[Vs] && ds[Vs].discardAll()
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
      addParent(ss, ds) {
        ! function(ss, ds, xs) {
          if (ss.parentRef) {
            if (ss.parentRef[Vs] === ds[Vs]) return void(ss._parentIndex = xs);
            if (xd(ss, ((ss, xs) => ss[Vs] === ds[Vs]))) return void(ss._parentIndex = xs)
          }
          void 0 === ss.parentRef ? (ss.parentRef = ds, ss._parentIndex = xs) : (ss.extraParents = {
            ref: ss.parentRef,
            index: ss._parentIndex,
            next: ss.extraParents
          }, ss.parentRef = ds, ss._parentIndex = xs)
        }(this, ss, ds)
      }
      setParentIndex(ss, ds) {
        ! function(ss, ds, xs) {
          if (void 0 !== ss.extraParents)
            if (ss.parentRef[Vs] !== ds[Vs]) {
              for (let fs = ss.extraParents; void 0 !== fs; fs = fs.next)
                if (fs.ref[Vs] === ds[Vs]) return void(fs.index = xs)
            } else ss._parentIndex = xs;
          else ss._parentIndex = xs
        }(this, ss, ds)
      }
      removeParent() {
        return function(ss, ds) {
          if (ss.parentRef && ss.parentRef[Vs] === ds[Vs]) return ss.extraParents ? (ss.parentRef = ss.extraParents.ref, ss._parentIndex = ss.extraParents.index, ss.extraParents = ss.extraParents.next) : (ss.parentRef = void 0, ss._parentIndex = void 0), !0;
          let xs = ss.extraParents,
            fs = null;
          for (; xs;) {
            if (xs.ref[Vs] === ds[Vs]) return fs ? fs.next = xs.next : ss.extraParents = xs.next, !0;
            fs = xs, xs = xs.next
          }
          return void 0 === ss.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ss) {
        return function(ss, ds) {
          if (void 0 !== ss.parentRef && ds(ss.parentRef, ss._parentIndex)) return {
            ref: ss.parentRef,
            index: ss._parentIndex
          };
          for (let xs = ss.extraParents; void 0 !== xs; xs = xs.next)
            if (ds(xs.ref, xs.index)) return {
              ref: xs.ref,
              index: xs.index
            }
        }(this, ss)
      }
      hasParent(ss) {
        return xd(this, ss)
      }
      indexInParent(ss) {
        return function(ss, ds) {
          if (ss.parentRef && ss.parentRef[Vs] === ds[Vs]) return ss._parentIndex;
          for (let xs = ss.extraParents; void 0 !== xs; xs = xs.next)
            if (xs.ref[Vs] === ds[Vs]) return xs.index
        }(this, ss)
      }
      getAllParents() {
        return function(ss) {
          const ds = [];
          ss.parentRef && ds.push({
            ref: ss.parentRef,
            index: ss._parentIndex
          });
          let xs = ss.extraParents;
          for (; xs;) ds.push({
            ref: xs.ref,
            index: xs.index
          }), xs = xs.next;
          return ds
        }(this)
      }
    }
    class Td {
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
        const ds = this.ref;
        if (ds[Fs]) {
          if ("string" !== typeof ds[Fs])
            for (const [xs, fs] of ds.entries()) fs && ss(fs[Vs], ds._collectionIndexes?.[xs] ?? xs);
          return
        }
        const xs = ds.constructor,
          fs = xs?.[Symbol.metadata];
        if (!fs) return;
        const Bs = fs[cs] ?? [];
        for (let Gs = 0; Gs < Bs.length; Gs++) {
          const xs = Bs[Gs],
            Ys = ds[fs[xs].name];
          Ys && ss(Ys[Vs], xs)
        }
      }
      forEachChildWithCtx(ss, ds) {
        this.forEachChild(((xs, fs) => ds(ss, xs, fs)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function yd(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
      var xs;
      Object.defineProperty(ss, Vs, {
        value: (xs = ds, new Td(xs)),
        enumerable: !1,
        writable: !0
      })
    }

    function Zd(ss, ds, xs, fs, Gs, Ys, rs) {
      void 0 !== rs ? rs(ds, fs, Ys) : "string" === typeof xs ? xj[xs]?.(ds, fs, Ys) : null != xs[Symbol.metadata] ? (xj.number(ds, fs[Xs], Ys), (Gs & Bs.ADD) === Bs.ADD && ss.tryEncodeTypeId(ds, xs, fs.constructor, Ys)) : xj.number(ds, fs[Xs], Ys)
    }
    const Cd = function(ss, ds, xs, fs, Gs, Ys, Xs, rs) {
        if (ds[Ys.offset++] = 255 & (fs | Gs), Gs === Bs.DELETE) return;
        const Es = xs.encDescriptor,
          qs = xs.ref,
          Ns = qs[gs][fs] ?? qs[Es.names[fs]];
        Zd(ss, ds, Es.types[fs], Ns, Gs, Ys, Es.encoders[fs])
      },
      Ad = function(ss, ds, xs, fs, Gs, Ys) {
        if (ds[Ys.offset++] = 255 & Gs, xj.number(ds, fs, Ys), Gs === Bs.DELETE) return;
        const Xs = xs.ref;
        if ((Gs & Bs.ADD) === Bs.ADD) {
          const ss = Xs.$indexes.get(fs);
          xj.string(ds, ss, Ys)
        }
        Zd(ss, ds, Xs[Fs], Xs[Ks](fs), Gs, Ys)
      },
      zd = function(ss, ds, xs, fs, Gs, Ys) {
        if (ds[Ys.offset++] = 255 & Gs, xj.number(ds, fs, Ys), Gs === Bs.DELETE) return;
        const Xs = xs.ref;
        Zd(ss, ds, Xs[Fs], Xs[Ks](fs), Gs, Ys)
      },
      ld = function(ss, ds, xs, fs, Gs, Ys) {
        const Xs = xs.ref;
        (Gs & Bs.ADD) === Bs.ADD && "function" === typeof Xs.set ? Ad(ss, ds, xs, fs, Gs, Ys) : zd(ss, ds, xs, fs, Gs, Ys)
      },
      od = function(ss, ds, xs, fs, Gs, Ys, rs, Es) {
        const qs = xs.refTarget,
          Ns = qs[Fs],
          ws = "string" !== typeof Ns;
        let Ls;
        if (Es && xs.isFiltered && ws) {
          const ss = qs.tmpItems[fs];
          if (!ss) return;
          if (Ls = ss[Xs], Gs === Bs.DELETE) Gs = Bs.DELETE_BY_REFID;
          else if ((Gs & Bs.ADD) === Bs.ADD) Gs = Bs.ADD_BY_REFID;
          else if ((Gs & Bs.MOVE) === Bs.MOVE) return
        } else if (Gs === Bs.DELETE && ws) {
          const ss = qs.tmpItems[fs];
          if (!ss) return;
          Ls = ss[Xs], Gs = Bs.DELETE_BY_REFID
        } else Ls = fs;
        if (ds[Ys.offset++] = 255 & Gs, xj.number(ds, Ls, Ys), Gs === Bs.DELETE || Gs === Bs.DELETE_BY_REFID) return;
        Zd(ss, ds, Ns, qs[Ks](fs, rs), Gs, Ys)
      };

    function md(ss, ds, xs, fs, Gs, Ys, rs) {
      const Es = ss.resyncVisited;
      let qs = Es.get(ss.currentRefId);
      if (void 0 === qs && Es.set(ss.currentRefId, qs = new Set), qs.add(fs), void 0 !== Gs && xs === Bs.ADD && Gs !== Ys) {
        const xs = Gs[Xs];
        void 0 !== xs && (ss.root.removeRef(xs), rs?.push({
          ref: ds,
          refId: ss.currentRefId,
          op: Bs.DELETE,
          dynamicIndex: fs,
          value: void 0,
          previousValue: Gs
        }))
      }
    }

    function Id(ss, ds, xs, fs) {
      const Bs = ds[Xs];
      if (void 0 === Bs || xs.has(Bs)) return;
      xs.add(Bs);
      const Gs = ds.constructor[Symbol.metadata],
        Ys = Gs?.[cs];
      if (void 0 === Ys) return;
      const rs = Gs[Ts];
      for (let Xs = 0; Xs < Ys.length; Xs++) {
        const Bs = Ys[Xs];
        if (void 0 !== rs && rs.includes(Bs)) continue;
        const Es = Gs[Bs],
          qs = ds[Es.name];
        qs && (Ux.is(Es.type) ? Id(ss, qs, xs, fs) : Qd(ss, qs, xs, fs))
      }
    }

    function Qd(ss, ds, xs, fs) {
      const Gs = ds[is] ?? ds,
        Ys = Gs[Xs];
      if (void 0 === Ys || xs.has(Ys)) return;
      xs.add(Ys);
      const rs = ss.resyncVisited.get(Ys);
      if (void 0 === rs) return;
      const Es = ss.root;
      Gs[Ls](rs, ((ss, xs) => {
        fs?.push({
          ref: ds,
          refId: Ys,
          op: Bs.DELETE,
          dynamicIndex: xs,
          value: void 0,
          previousValue: ss
        });
        const Gs = ss?.[Xs];
        void 0 !== Gs && Es.removeRef(Gs)
      }), (ds => {
        Ux.isSchema(ds) && Id(ss, ds, xs, fs)
      }))
    }
    const kd = 1,
      Pd = 2,
      nd = 3,
      Md = 4,
      td = 5;

    function hd(ss, ds, xs, fs, Gs, Ys, rs, Es, qs) {
      const Ns = ss.root;
      let Ks;
      if ((ds & Bs.DELETE) === Bs.DELETE) {
        const ss = Gs?.[Xs];
        void 0 !== ss && Ns.removeRef(ss), ds !== Bs.DELETE_AND_ADD && xs[ws](fs), Ks = void 0
      }
      if (ds === Bs.DELETE);
      else if ("string" === typeof Ys) Ks = pj[Ys](rs, Es);
      else if (Aj(Ys)) Ks = function(ss, ds, xs) {
        return aj(ss, (0, pj[ss.wire])(ds, xs))
      }(Ys.quantized, rs, Es);
      else if (Ux.is(Ys)) {
        const xs = pj.number(rs, Es);
        if (Ks = Ns.refs.get(xs), (ds & Bs.ADD) === Bs.ADD) {
          const fs = ss.getInstanceType(rs, Es, Ys);
          Ks || (Ks = ss.createInstanceOfType(fs)), Ns.addRef(xs, Ks, Ks !== Gs || ds === Bs.DELETE_AND_ADD && Ks === Gs)
        }
      } else {
        const xs = (Ls = Object.keys(Ys)[0], uj[Ls]),
          fs = pj.number(rs, Es);
        null !== ss.resyncVisited && function(ss, ds) {
          const xs = ss.resyncVisited;
          xs.has(ds) || xs.set(ds, new Set)
        }(ss, fs);
        const ws = Ns.refs.has(fs) ? Gs || Ns.refs.get(fs) : xs.constructor.initializeForDecoder();
        if (Ks = ws.clone(!0), Ks[Fs] = Object.values(Ys)[0], Gs) {
          let ss = Gs[Xs];
          if (void 0 !== ss && fs !== ss) {
            (ds & Bs.DELETE) !== Bs.DELETE && Ns.removeRef(ss);
            const xs = Gs.entries();
            let fs;
            for (;
              (fs = xs.next()) && !fs.done;) {
              const [ds, xs] = fs.value;
              "object" === typeof xs && (ss = xs[Xs]), qs?.push({
                ref: Gs,
                refId: ss,
                op: Bs.DELETE,
                field: ds,
                value: void 0,
                previousValue: xs
              })
            }
          }
        }
        Ns.addRef(fs, Ks, ws !== Gs || ds === Bs.DELETE_AND_ADD && ws === Gs)
      }
      var Ls;
      return Ks
    }
    const Dd = function(ss, ds, xs, fs, Bs) {
        const Gs = ds[xs.offset++],
          Ys = fs.constructor[Symbol.metadata],
          Xs = Gs >> 6 << 6,
          rs = Gs % (Xs || 255),
          Es = Ys[rs];
        if (void 0 === Es) return console.warn("@colyseus/schema: field not defined at", {
          index: rs,
          ref: fs.constructor.name,
          metadata: Ys
        }), -1;
        const qs = !0 === Es.deprecated,
          Ns = qs ? void 0 : fs[Ks](rs),
          ws = hd(ss, Xs, fs, rs, Ns, Es.type, ds, xs, Bs);
        qs || (null !== ws && void 0 !== ws && (fs[Es.name] = ws), Ns !== ws && Bs?.push({
          ref: fs,
          refId: ss.currentRefId,
          op: Xs,
          field: Es.name,
          value: ws,
          previousValue: Ns
        }))
      },
      sx = function(ss, ds, xs, fs, Gs) {
        const Ys = fs[is] ?? fs,
          Xs = ds[xs.offset++];
        if (Xs === Bs.CLEAR) return ss.removeChildRefs(Ys, Gs), void Ys.clear();
        const rs = pj.number(ds, xs),
          Es = Ys[Fs],
          qs = Ys.constructor.COLLECTION_KIND;
        let Ns;
        (Xs & Bs.ADD) === Bs.ADD ? qs === kd ? (Ns = pj.string(ds, xs), Ys.setIndex(rs, Ns)) : Ns = rs : Ns = Ys.getIndex(rs);
        const ws = Ys[Ks](rs),
          Ls = hd(ss, Xs, fs, rs, ws, Es, ds, xs, Gs);
        if (null !== ss.resyncVisited && md(ss, fs, Xs, Ns, ws, Ls, Gs), null !== Ls && void 0 !== Ls) switch (qs) {
          case kd:
            Ys.$items.set(Ns, Ls);
            break;
          case Pd:
            Ys.$setAt(rs, Ls, null !== ss.resyncVisited && Xs === Bs.ADD ? Bs.REPLACE : Xs);
            break;
          case nd:
          case Md:
          case td:
            Ys.$items.has(rs) || (Ys.$items.set(rs, Ls), "number" === typeof Ys.$refId && rs >= Ys.$refId && (Ys.$refId = rs + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Ys.constructor?.name} \u2014 item at index ${rs} was not stored.`)
        }
        ws !== Ls && Gs?.push({
          ref: fs,
          refId: ss.currentRefId,
          op: Xs,
          dynamicIndex: Ns,
          value: Ls,
          previousValue: ws
        })
      },
      jx = function(ss, ds, xs, fs, Gs) {
        const Ys = fs[is] ?? fs;
        let Xs, rs = ds[xs.offset++];
        if (rs === Bs.CLEAR) return ss.removeChildRefs(Ys, Gs), void Ys.clear();
        if (rs === Bs.REVERSE) return void Ys.items.reverse();
        if (rs === Bs.DELETE_BY_REFID) {
          const rs = pj.number(ds, xs),
            Es = ss.root.refs.get(rs);
          if (void 0 === Es) return;
          if (ss.root.removeRef(rs), Xs = Ys.findIndex((ss => ss === Es)), -1 === Xs) return;
          return Ys[ws](Xs), void Gs?.push({
            ref: fs,
            refId: ss.currentRefId,
            op: Bs.DELETE,
            dynamicIndex: Xs,
            value: void 0,
            previousValue: Es
          })
        }
        if (rs === Bs.ADD_BY_REFID) {
          const fs = pj.number(ds, xs),
            Bs = ss.root.refs.get(fs);
          Bs && (Xs = Ys.findIndex((ss => ss === Bs))), -1 !== Xs && void 0 !== Xs || (Xs = Ys.length)
        } else Xs = pj.number(ds, xs);
        const Es = Ys[Fs];
        let qs = Xs;
        const Ns = Ys.items[Xs],
          Ks = hd(ss, rs, fs, Xs, Ns, Es, ds, xs, Gs);
        null !== ss.resyncVisited && md(ss, fs, rs, Xs, Ns, Ks, Gs), null !== Ks && void 0 !== Ks && Ks !== Ns && Ys.$setAt(Xs, Ks, null !== ss.resyncVisited && rs === Bs.ADD ? Bs.REPLACE : rs), Ns !== Ks && Gs?.push({
          ref: fs,
          refId: ss.currentRefId,
          op: rs,
          dynamicIndex: qs,
          value: Ks,
          previousValue: Ns
        })
      };
    class dx extends Error {}

    function xx(ss, ds, xs, fs) {
      if (!(ss instanceof ds)) throw new dx(`a '${ds.name}' was expected, but '${ss&&ss.constructor.name}' was provided in ${xs.constructor.name}#${fs}`)
    }
    const fx = (ss, ds) => {
        const xs = ss.toString(),
          fs = ds.toString();
        return xs < fs ? -1 : xs > fs ? 1 : 0
      },
      Jx = {
        get: (ss, ds) => "symbol" === typeof ds || isNaN(ds) ? Reflect.get(ss, ds) : ss.items[ds],
        set: (ss, ds, xs) => {
          if ("symbol" !== typeof ds && !isNaN(ds)) {
            if (void 0 === xs || null === xs) ss.$deleteAt(ds);
            else {
              let fs;
              if (xs[Vs]) {
                xx(xs, ss[Fs], ss, ds);
                const Gs = ss.items[ds];
                ss.isMovingItems ? (fs = ss.$wireIndex(Number(ds)), void 0 !== Gs ? xs[Vs].isNew ? ss[Vs].indexedOperation(fs, Bs.MOVE_AND_ADD) : (ss[Vs].getChange(fs) & Bs.DELETE) === Bs.DELETE ? ss[Vs].indexedOperation(fs, Bs.DELETE_AND_MOVE) : ss[Vs].indexedOperation(fs, Bs.MOVE) : xs[Vs].isNew && ss[Vs].indexedOperation(fs, Bs.ADD), xs[Vs].setParent(ss, ss[Vs].root, fs)) : fs = ss.$changeAt(Number(ds), xs), void 0 !== Gs && Gs[Vs].root?.remove(Gs[Vs])
              } else fs = ss.$changeAt(Number(ds), xs);
              ss.items[ds] = xs, void 0 !== fs && (ss.tmpItems[fs] = xs)
            }
            return !0
          }
          return Reflect.set(ss, ds, xs)
        },
        deleteProperty: (ss, ds) => ("number" === typeof ds ? ss.$deleteAt(ds) : delete ss[ds], !0),
        has: (ss, ds) => "symbol" === typeof ds || isNaN(Number(ds)) ? Reflect.has(ss, ds) : Reflect.has(ss.items, ds)
      };
    class Bx {
      [Vs];
      [Xs];
      [is];
      [Fs];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Es] = od;
      static[qs] = jx;
      static COLLECTION_KIND = Pd;
      static[Ns](ss, ds, xs) {
        if (!xs) return !0;
        const fs = ss[is] ?? ss;
        return "string" === typeof fs[Fs] || xs.isChangeTreeVisible(fs.tmpItems[ds]?.[Vs])
      }
      static is(ss) {
        return Array.isArray(ss) || void 0 !== ss.array
      }
      static from(ss) {
        return new Bx(...Array.from(ss))
      }
      constructor() {
        this[Fs] = void 0, this[is] = this;
        const ss = new Proxy(this, Jx);
        return Object.defineProperty(this, Vs, {
          value: new Ud(ss, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ss
      }
      static initializeForDecoder() {
        const ss = Object.create(Bx.prototype);
        ss.items = [], ss.isMovingItems = !1, ss._needsCompaction = !1, ss[Fs] = void 0, ss[is] = ss;
        const ds = new Proxy(ss, Jx);
        return yd(ss, ds), ds
      }
      set length(ss) {
        0 === ss ? this.clear() : ss < this.items.length ? this.splice(ss, this.length - ss) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Vs].pause()
      }
      resumeTracking() {
        this[Vs].resume()
      }
      untracked(ss) {
        return this[Vs].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Vs].paused
      }
      push() {
        const ss = this[is],
          ds = ss.items,
          xs = ss.tmpItems,
          fs = ss[Vs],
          Gs = ss[Fs];
        let Ys = xs.length;
        for (let Xs = 0, rs = arguments.length; Xs < rs; Xs++, Ys++) {
          const rs = Xs < 0 || arguments.length <= Xs ? void 0 : arguments[Xs];
          if (void 0 === rs || null === rs) return;
          "object" === typeof rs && Gs && xx(rs, Gs, ss, Xs), fs.indexedOperation(Ys, Bs.ADD), ds.push(rs), xs.push(rs), rs[Vs]?.setParent(this, fs.root, Ys)
        }
        return Ys
      }
      pop() {
        const ss = this[is],
          ds = ss.tmpItems,
          xs = ss.deletedIndexes;
        let fs = -1;
        for (let Gs = ds.length - 1; Gs >= 0; Gs--)
          if (!0 !== xs[Gs]) {
            fs = Gs;
            break
          } if (fs < 0) return;
        const Bs = ss.$isUnsentAdd(fs);
        return ss[Vs].delete(fs), Bs ? ss.$cancelAdd(fs) : xs[fs] = !0, ss.items.pop()
      }
      at(ss) {
        return ss < 0 && (ss += this.length), this.items[ss]
      }
      $wireIndex(ss) {
        const ds = this.deletedIndexes;
        if (0 === ds.length) return ss;
        const xs = this.tmpItems;
        let fs = 0;
        for (let Bs = 0; Bs < xs.length; Bs++)
          if (!0 !== ds[Bs]) {
            if (fs === ss) return Bs;
            fs++
          } return xs.length + (ss - fs)
      }
      $isUnsentAdd(ss) {
        const ds = this[Vs];
        return 0 === (576 & ds.flags) && !ds.paused && "string" !== typeof this[Fs] && ds.operationAt(ss) === Bs.ADD
      }
      $cancelAdd(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const xs = this[Vs],
          fs = this.tmpItems[ss];
        this.tmpItems.splice(ss, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ss, 1), xs.removeAt(ss, 1);
        const Bs = fs?.[Vs];
        void 0 !== Bs && void 0 === Bs.root && Bs.removeParent(this), ds && this.$reindexChildren(ss)
      }
      $reindexChildren(ss, ds) {
        if (!this[Vs].hasFilteredFields) return;
        if ("string" === typeof this[Fs]) return;
        const xs = this.tmpItems,
          fs = xs.length;
        if (void 0 !== ds)
          for (; ss < fs && xs[ss] === ds[ss];) ss++;
        for (let Bs = ss; Bs < fs; Bs++) xs[Bs]?.[Vs]?.setParentIndex(this, Bs)
      }
      $changeAt(ss, ds) {
        if (void 0 === ds || null === ds) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ss] === ds) return;
        const xs = void 0 !== this.items[ss] ? "object" === typeof ds ? Bs.DELETE_AND_ADD : Bs.REPLACE : Bs.ADD,
          fs = this.$wireIndex(ss),
          Gs = this[Vs];
        return Gs.change(fs, xs), ds[Vs]?.setParent(this, Gs.root, fs), fs
      }
      $deleteAt(ss, ds) {
        this[Vs].delete(this.$wireIndex(ss), ds)
      }
      $setAt(ss, ds, xs) {
        xs === Bs.ADD && void 0 !== this.items[ss] ? this.items.splice(ss, 0, ds) : xs === Bs.DELETE_AND_MOVE ? (this.items.splice(ss, 1), this.items[ss] = ds) : (ss > this.items.length && (this._needsCompaction = !0), this.items[ss] = ds)
      }
      clear() {
        const ss = this[is];
        if (0 === ss.items.length) return;
        const ds = ss[Vs];
        ds.forEachChild(((ss, xs) => {
          ds.root?.remove(ss)
        })), ds.discard(), ds.operation(Bs.CLEAR), ss.items.length = 0, ss.tmpItems.length = 0
      } [ps]() {
        const ss = this[is] ?? this,
          ds = ss[Vs];
        if (ds.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const xs = ss.items;
        for (let fs = 0; fs < xs.length; fs++) xs[fs]?.[ps]?.();
        ss.items.length = 0, ss.tmpItems.length = 0, ss.deletedIndexes.length = 0, ds.recycle(), ss[Xs] = void 0
      }
      concat() {
        return new Bx(...this.items.concat(...arguments))
      }
      join(ss) {
        return this.items.join(ss)
      }
      reverse() {
        const ss = this[is],
          ds = ss[Vs];
        if (ds.has() || ss.deletedIndexes.length > 0) {
          const ds = ss.items.slice().reverse();
          return this.clear(), this.push(...ds), this
        }
        return ds.operation(Bs.REVERSE), ss.items.reverse(), ss.tmpItems.reverse(), ss.$reindexChildren(0), this
      }
      shift() {
        const ss = this[is],
          ds = ss.items;
        if (0 === ds.length) return;
        const xs = ss[Vs],
          fs = ss.deletedIndexes;
        let Gs = 0;
        for (; !0 === fs[Gs];) Gs++;
        const Ys = ss.$isUnsentAdd(Gs);
        return xs.delete(Gs, Bs.DELETE), Ys ? ss.$cancelAdd(Gs) : fs[Gs] = !0, ds.shift()
      }
      slice(ss, ds) {
        const xs = new Bx;
        return xs.push(...this.items.slice(ss, ds)), xs
      }
      sort() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fx;
        const ds = this[is];
        ds.isMovingItems = !0;
        const xs = ds[Vs];
        return ds.items.sort(ss).forEach(((ss, ds) => xs.change(ds, Bs.REPLACE))), ds.tmpItems.sort(ss), ds.$reindexChildren(0), ds.isMovingItems = !1, this
      }
      splice(ss, ds) {
        const xs = this[is],
          fs = xs[Vs],
          Gs = xs.items,
          Ys = xs.tmpItems,
          Xs = xs.deletedIndexes,
          rs = Gs.length,
          Es = Ys.length;
        for (var qs = arguments.length, Ns = new Array(qs > 2 ? qs - 2 : 0), Ks = 2; Ks < qs; Ks++) Ns[Ks - 2] = arguments[Ks];
        const ws = Ns.length,
          Ls = [];
        for (let Bs = 0; Bs < Es; Bs++) !0 !== Xs[Bs] && Ls.push(Bs);
        let Fs;
        if (rs > ss) {
          void 0 === ds && (ds = rs - ss);
          for (let Gs = ss; Gs < ss + ds; Gs++) {
            const ss = Ls[Gs],
              ds = xs.$isUnsentAdd(ss);
            fs.delete(ss, Bs.DELETE), ds ? (Fs ??= []).push(ss) : Xs[ss] = !0
          }
        } else ds = 0;
        if (ws > 0) {
          const Gs = Ls[ss] ?? rs,
            Es = Math.min(ws, ds);
          for (let ss = 0; ss < Es; ss++) {
            const ds = Gs + ss;
            let xs;
            const rs = void 0 !== Fs ? Fs.indexOf(ds) : -1; - 1 !== rs ? (Fs.splice(rs, 1), xs = Bs.ADD) : xs = Xs[ds] ? Bs.DELETE_AND_ADD : Bs.ADD, fs.indexedOperation(ds, xs), Ys[ds] = Ns[ss], Xs[ds] = !1, Ns[ss][Vs]?.setParent(this, fs.root, ds)
          }
          const qs = ws - Es;
          if (qs > 0) {
            const ss = Gs + Es;
            fs.insertAt(ss, qs);
            for (let ds = 0; ds < qs; ds++) Ns[Es + ds][Vs]?.setParent(this, fs.root, ss + ds);
            Xs.length > 0 && Xs.splice(ss, 0, ...new Array(qs).fill(!1)), Ys.splice(ss, 0, ...Ns.slice(Es)), xs.$reindexChildren(ss + qs)
          }
        }
        if (void 0 !== Fs && Fs.length > 0) {
          for (let ss = Fs.length - 1; ss >= 0; ss--) xs.$cancelAdd(Fs[ss], !1);
          xs.$reindexChildren(Fs[0])
        }
        return fs.root?.enqueueChangeTree(fs), Gs.splice(ss, ds, ...Ns)
      }
      unshift() {
        const ss = this[is],
          ds = ss[Vs];
        ds.unshift(arguments.length);
        for (let fs = 0; fs < arguments.length; fs++)(fs < 0 || arguments.length <= fs ? void 0 : arguments[fs])?.[Vs]?.setParent(this, ds.root, fs);
        const xs = ss.deletedIndexes;
        return xs.length > 0 && xs.unshift(...new Array(arguments.length).fill(!1)), ss.tmpItems.unshift(...arguments), ss.$reindexChildren(arguments.length), ss.items.unshift(...arguments)
      }
      indexOf(ss, ds) {
        return this.items.indexOf(ss, ds)
      }
      lastIndexOf(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ss, ds)
      }
      every(ss, ds) {
        return this.items.every(ss, ds)
      }
      some(ss, ds) {
        return this.items.some(ss, ds)
      }
      forEach(ss, ds) {
        return this.items.forEach(ss, ds)
      }
      map(ss, ds) {
        return this.items.map(ss, ds)
      }
      filter(ss, ds) {
        return this.items.filter(ss, ds)
      }
      reduce(ss, ds) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ss, ds) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ss, ds) {
        return this.items.find(ss, ds)
      }
      findIndex(ss, ds) {
        return this.items.findIndex(ss, ds)
      }
      fill(ss, ds, xs) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ss, ds, xs) {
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
        return Bx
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
      includes(ss, ds) {
        return this.items.includes(ss, ds)
      }
      flatMap(ss, ds) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ss) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ss, ds) {
        const xs = this.items.slice();
        return ss < 0 && (ss += this.length), xs[ss] = ds, new Bx(...xs)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ss) {
        return this.items.slice().sort(ss)
      }
      toSpliced(ss, ds) {
        for (var xs = arguments.length, fs = new Array(xs > 2 ? xs - 2 : 0), Bs = 2; Bs < xs; Bs++) fs[Bs - 2] = arguments[Bs];
        const Gs = this.items.slice();
        return Gs.splice.apply(Gs, arguments), Gs
      }
      shuffle() {
        return this.move((ss => {
          let ds = this.items.length;
          for (; 0 != ds;) {
            let ss = Math.floor(Math.random() * ds);
            ds--, [this[ds], this[ss]] = [this[ss], this[ds]]
          }
        }))
      }
      move(ss) {
        return this.isMovingItems = !0, ss(this), this.isMovingItems = !1, this
      } [Ks](ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = this[is] ?? this;
        return ds || xs.deletedIndexes[ss] ? xs.items[ss] : xs.tmpItems[ss] || xs.items[ss]
      } [ws](ss) {
        const ds = this[is] ?? this;
        ds.items[ss] = void 0, ds._needsCompaction = !0
      } [Os]() {
        const ss = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ss), this.deletedIndexes.length = 0)
      } [us]() {
        const ss = this[is] ?? this;
        ss._needsCompaction && (ss._needsCompaction = !1, ss.items = ss.items.filter((ss => void 0 !== ss)))
      } [Ls](ss, ds, xs) {
        const fs = this[is] ?? this,
          Bs = fs.items;
        let Gs = !1;
        for (let Ys = 0; Ys < Bs.length; Ys++) {
          const Xs = Bs[Ys];
          ss.has(Ys) ? xs(Xs) : (Gs = !0, ds(Xs, Ys), fs[ws](Ys))
        }
        Gs && fs[us]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ss => "function" === typeof ss.toJSON ? ss.toJSON() : ss))
      }
      clone(ss) {
        let ds;
        return ss ? (ds = new Bx, ds.push(...this.items)) : ds = new Bx(...this.map((ss => ss[Vs] ? ss.clone() : ss))), ds
      }
    }
    ej("array", {
      constructor: Bx
    });
    class Gx {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ss) {
        const ds = this.indexByKey[ss];
        return void 0 === ds ? void 0 : ds
      }
      assign(ss) {
        const ds = this.nextIndex++;
        return this.indexByKey[ss] = ds, this.keyByIndex.set(ds, ss), ds
      }
      snapshot(ss, ds) {
        (this.snapshots ??= new Map).set(ss, ds)
      }
      forgetSnapshot(ss) {
        this.snapshots?.delete(ss)
      }
      snapshotAt(ss) {
        return this.snapshots?.get(ss)
      }
      setIndex(ss, ds) {
        this.keyByIndex.set(ss, ds), this.indexByKey[ds] = ss
      }
      keyOf(ss) {
        return this.keyByIndex.get(ss)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ss] of this.snapshots) {
            const ds = this.keyByIndex.get(ss);
            void 0 !== ds && (delete this.indexByKey[ds], this.keyByIndex.delete(ss))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Yx {
      [Vs];
      [Xs];
      childType;
      [Fs];
      $items = new Map;
      journal = new Gx;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= bj()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= bj()).priority = ss
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Es] = Ad;
      static[qs] = sx;
      static COLLECTION_KIND = kd;
      static[Ns](ss, ds, xs) {
        if (!xs || "string" === typeof ss[Fs]) return !0;
        const fs = ss[Ks](ds) ?? ss.journal.snapshotAt(ds);
        return xs.isChangeTreeVisible(fs[Vs])
      }
      static is(ss) {
        return void 0 !== ss.map
      }
      constructor(ss) {
        if (Object.defineProperty(this, Vs, {
            value: new Ud(this),
            enumerable: !1,
            writable: !0
          }), this[Fs] = void 0, ss)
          if (ss instanceof Map || ss instanceof Yx) ss.forEach(((ss, ds) => this.set(ds, ss)));
          else
            for (const ds in ss) this.set(ds, ss[ds])
      }
      static initializeForDecoder() {
        const ss = Object.create(Yx.prototype);
        return ss.$items = new Map, ss.journal = new Gx, ss[Fs] = void 0, yd(ss), ss
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Yx
      }
      set(ss, ds) {
        if (void 0 === ds || null === ds) throw new Error(`MapSchema#set('${ss}', ${ds}): trying to set ${ds} value on '${ss}'.`);
        "object" === typeof ds && this[Fs] && xx(ds, this[Fs], this, ss), ss = ss.toString();
        const xs = this[Vs],
          fs = void 0 !== ds[Vs],
          Gs = this.journal;
        let Ys, Xs = Gs.indexOf(ss);
        if (void 0 !== Xs) {
          Ys = Bs.REPLACE;
          const xs = this.$items.get(ss);
          if (xs === ds) return;
          fs && (Ys = Bs.DELETE_AND_ADD, void 0 !== xs && xs[Vs].root?.remove(xs[Vs])), void 0 !== Gs.snapshotAt(Xs) && Gs.forgetSnapshot(Xs)
        } else Xs = Gs.assign(ss), Ys = Bs.ADD;
        return this.$items.set(ss, ds), Ys === Bs.ADD && xs.isStreamCollection ? void 0 !== xs.root && cj(this, xs.root, Xs) : xs.change(Xs, Ys), fs && ds[Vs].setParent(this, xs.root, Xs), this
      }
      get(ss) {
        return this.$items.get(ss)
      }
      getOrInsert(ss, ds) {
        return this.$items.has(ss) ? this.$items.get(ss) : (this.set(ss, ds), ds)
      }
      getOrInsertComputed(ss, ds) {
        if (this.$items.has(ss)) return this.$items.get(ss);
        const xs = ds(ss);
        return this.set(ss, xs), xs
      }
      delete(ss) {
        if (!this.$items.has(ss)) return !1;
        const ds = this.journal.indexOf(ss),
          xs = this.$items.get(ss),
          fs = this[Vs];
        if (fs.isStreamCollection) {
          const Bs = fs.root;
          let Gs = !1;
          return void 0 !== Bs && (Gs = Hj(this, Bs, this[Xs], ds)), void 0 !== xs?.[Vs] && Bs?.remove(xs[Vs]), this.$items.delete(ss), Gs || this.journal.snapshot(ds, xs), !0
        }
        return this.journal.snapshot(ds, xs), fs.delete(ds), this.$items.delete(ss)
      }
      clear() {
        const ss = this[Vs];
        ss.discard(), ss.forEachChild(((ds, xs) => {
          ss.root?.remove(ds)
        })), this.journal.reset(), this.$items.clear(), ss.operation(Bs.CLEAR)
      } [ps]() {
        const ss = this[Vs];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[ps]?.())), this.$items.clear(), this.journal.reset(), ss.recycle(), this[Xs] = void 0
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
        this[Vs].pause()
      }
      resumeTracking() {
        this[Vs].resume()
      }
      untracked(ss) {
        return this[Vs].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Vs].paused
      }
      setIndex(ss, ds) {
        this.journal.setIndex(ss, ds)
      }
      getIndex(ss) {
        return this.journal.keyOf(ss)
      } [Ks](ss) {
        const ds = this.journal.keyOf(ss);
        return void 0 !== ds ? this.$items.get(ds) : void 0
      } [ws](ss) {
        const ds = this.journal.keyOf(ss);
        void 0 !== ds && (this.$items.delete(ds), this.journal.keyByIndex.delete(ss))
      } [Ls](ss, ds, xs) {
        let fs = null;
        if (this.$items.forEach(((Bs, Gs) => {
            ss.has(Gs) ? xs(Bs) : ((fs ??= new Set).add(Gs), ds(Bs, Gs))
          })), null !== fs) {
          fs.forEach((ss => {
            this.$items.delete(ss), delete this.journal.indexByKey[ss]
          }));
          const ss = [];
          this.journal.keyByIndex.forEach(((ds, xs) => {
            fs.has(ds) && ss.push(xs)
          }));
          for (let ds = 0; ds < ss.length; ds++) this.journal.keyByIndex.delete(ss[ds])
        }
      } [Os]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ss) {
        yj(this, ss)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ss => {
          let [ds, xs] = ss;
          return [ds, "function" === typeof xs.toJSON ? xs.toJSON() : xs]
        })))
      }
      clone(ss) {
        let ds;
        return ss ? ds = Object.assign(new Yx, this) : (ds = new Yx, this.forEach(((ss, xs) => {
          ss[Vs] ? ds.set(xs, ss.clone()) : ds.set(xs, ss)
        }))), ds
      }
    }
    ej("map", {
      constructor: Yx
    });
    class Xx {
      [Vs];
      [Xs];
      [Fs];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= bj()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= bj()).priority = ss
      }
      static[Es] = zd;
      static[qs] = sx;
      static COLLECTION_KIND = Md;
      static[Ns](ss, ds, xs) {
        return !xs || "string" === typeof ss[Fs] || xs.isChangeTreeVisible((ss[Ks](ds) ?? ss.deletedItems[ds])[Vs])
      }
      static is(ss) {
        return void 0 !== ss.collection
      }
      constructor(ss) {
        Object.defineProperty(this, Vs, {
          value: new Ud(this),
          enumerable: !1,
          writable: !0
        }), this[Fs] = void 0, ss && ss.forEach((ss => this.add(ss)))
      }
      static initializeForDecoder() {
        const ss = Object.create(Xx.prototype);
        return ss.$items = new Map, ss.deletedItems = {}, ss.$refId = 0, ss[Fs] = void 0, yd(ss), ss
      }
      add(ss) {
        const ds = this.$refId++,
          xs = this[Vs];
        return this.$items.set(ds, ss), xs.isStreamCollection ? void 0 !== xs.root && cj(this, xs.root, ds) : xs.change(ds), void 0 !== ss[Vs] && ss[Vs].setParent(this, xs.root, ds), ds
      }
      at(ss) {
        const ds = Array.from(this.$items.keys())[ss];
        return this.$items.get(ds)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ss) {
        const ds = this.$items.entries();
        let xs, fs;
        for (;
          (fs = ds.next()) && !fs.done;)
          if (ss === fs.value[1]) {
            xs = fs.value[0];
            break
          } if (void 0 === xs) return !1;
        const Bs = this[Vs];
        if (Bs.isStreamCollection) {
          const ss = Bs.root,
            ds = this.$items.get(xs);
          return void 0 !== ss && Hj(this, ss, this[Xs], xs), void 0 !== ds?.[Vs] && ss?.remove(ds[Vs]), this.deletedItems[xs] = ds, this.$items.delete(xs)
        }
        return this.deletedItems[xs] = Bs.delete(xs), this.$items.delete(xs)
      }
      clear() {
        const ss = this[Vs];
        ss.discard(), ss.forEachChild(((ds, xs) => {
          ss.root?.remove(ds)
        })), this.$items.clear(), ss.operation(Bs.CLEAR)
      } [ps]() {
        const ss = this[Vs];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[ps]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ss.recycle(), this[Xs] = void 0
      }
      has(ss) {
        return Array.from(this.$items.values()).some((ds => ds === ss))
      }
      forEach(ss) {
        this.$items.forEach(((ds, xs, fs) => ss(ds, xs, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Vs].pause()
      }
      resumeTracking() {
        this[Vs].resume()
      }
      untracked(ss) {
        return this[Vs].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Vs].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ss, ds) {}
      getIndex(ss) {
        return ss
      } [Ks](ss) {
        return this.$items.get(ss)
      } [ws](ss) {
        this.$items.delete(ss)
      } [Ls](ss, ds, xs) {
        let fs = null;
        if (this.$items.forEach(((Bs, Gs) => {
            ss.has(Gs) ? xs(Bs) : ((fs ??= []).push(Gs), ds(Bs, Gs))
          })), null !== fs)
          for (let Bs = 0; Bs < fs.length; Bs++) this[ws](fs[Bs])
      } [Os]() {
        for (const ss in this.deletedItems) delete this.deletedItems[ss]
      }
      _dropView(ss) {
        yj(this, ss)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach(((ds, xs) => {
          ss.push("function" === typeof ds.toJSON ? ds.toJSON() : ds)
        })), ss
      }
      clone(ss) {
        let ds;
        return ss ? ds = Object.assign(new Xx, this) : (ds = new Xx, this.forEach((ss => {
          ss[Vs] ? ds.add(ss.clone()) : ds.add(ss)
        }))), ds
      }
    }
    ej("collection", {
      constructor: Xx
    });
    class rx {
      [Vs];
      [Xs];
      [Fs];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= bj()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= bj()).priority = ss
      }
      static[Es] = zd;
      static[qs] = sx;
      static COLLECTION_KIND = nd;
      static[Ns](ss, ds, xs) {
        return !xs || "string" === typeof ss[Fs] || xs.isVisible((ss[Ks](ds) ?? ss.deletedItems[ds])[Vs])
      }
      static is(ss) {
        return void 0 !== ss.set
      }
      constructor(ss) {
        Object.defineProperty(this, Vs, {
          value: new Ud(this),
          enumerable: !1,
          writable: !0
        }), this[Fs] = void 0, ss && ss.forEach((ss => this.add(ss)))
      }
      static initializeForDecoder() {
        const ss = Object.create(rx.prototype);
        return ss.$items = new Map, ss.deletedItems = {}, ss.$refId = 0, ss[Fs] = void 0, yd(ss), ss
      }
      add(ss) {
        if (this.has(ss)) return !1;
        const ds = this.$refId++,
          xs = this[Vs];
        return this.$items.set(ds, ss), xs.isStreamCollection ? void 0 !== xs.root && cj(this, xs.root, ds) : xs.change(ds, Bs.ADD), void 0 !== ss[Vs] && ss[Vs].setParent(this, xs.root, ds), ds
      }
      entries() {
        return this.$items.entries()
      }
      delete(ss) {
        const ds = this.$items.entries();
        let xs, fs;
        for (;
          (fs = ds.next()) && !fs.done;)
          if (ss === fs.value[1]) {
            xs = fs.value[0];
            break
          } if (void 0 === xs) return !1;
        const Bs = this[Vs];
        if (Bs.isStreamCollection) {
          const ss = Bs.root,
            ds = this.$items.get(xs);
          return void 0 !== ss && Hj(this, ss, this[Xs], xs), void 0 !== ds?.[Vs] && ss?.remove(ds[Vs]), this.deletedItems[xs] = ds, this.$items.delete(xs)
        }
        return this.deletedItems[xs] = Bs.delete(xs), this.$items.delete(xs)
      }
      clear() {
        const ss = this[Vs];
        ss.discard(), this.$items.clear(), ss.operation(Bs.CLEAR)
      } [ps]() {
        const ss = this[Vs];
        if (ss.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ss => ss?.[ps]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ss.recycle(), this[Xs] = void 0
      }
      has(ss) {
        const ds = this.$items.values();
        let xs, fs = !1;
        for (;
          (xs = ds.next()) && !xs.done;)
          if (ss === xs.value) {
            fs = !0;
            break
          } return fs
      }
      forEach(ss) {
        this.$items.forEach(((ds, xs, fs) => ss(ds, xs, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Vs].pause()
      }
      resumeTracking() {
        this[Vs].resume()
      }
      untracked(ss) {
        return this[Vs].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Vs].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ss, ds) {}
      getIndex(ss) {
        return ss
      } [Ks](ss) {
        return this.$items.get(ss)
      } [ws](ss) {
        this.$items.delete(ss)
      } [Ls](ss, ds, xs) {
        let fs = null;
        if (this.$items.forEach(((Bs, Gs) => {
            ss.has(Gs) ? xs(Bs) : ((fs ??= []).push(Gs), ds(Bs, Gs))
          })), null !== fs)
          for (let Bs = 0; Bs < fs.length; Bs++) this[ws](fs[Bs])
      } [Os]() {
        for (const ss in this.deletedItems) delete this.deletedItems[ss]
      }
      _dropView(ss) {
        yj(this, ss)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach(((ds, xs) => {
          ss.push("function" === typeof ds.toJSON ? ds.toJSON() : ds)
        })), ss
      }
      clone(ss) {
        let ds;
        return ss ? ds = Object.assign(new rx, this) : (ds = new rx, this.forEach((ss => {
          ss[Vs] ? ds.add(ss.clone()) : ds.add(ss)
        }))), ds
      }
    }
    ej("set", {
      constructor: rx
    });
    class Ex {
      [Vs];
      [Xs];
      [Fs];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ss) {
        (this._stream ??= bj()).maxPerTick = ss
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ss) {
        (this._stream ??= bj()).priority = ss
      }
      static $isStream = !0;
      static[Es] = zd;
      static[qs] = sx;
      static COLLECTION_KIND = td;
      static[Ns](ss, ds, xs) {
        if (!xs) return !0;
        const fs = ss[Ks](ds);
        return void 0 !== fs && xs.isVisible(fs[Vs])
      }
      static is(ss) {
        return ss && void 0 !== ss.stream
      }
      constructor() {
        Object.defineProperty(this, Vs, {
          value: new Ud(this),
          enumerable: !1,
          writable: !0
        }), this[Fs] = void 0
      }
      static initializeForDecoder() {
        const ss = Object.create(Ex.prototype);
        return ss.$items = new Map, ss.$nextPosition = 0, ss._itemIndex = new Map, ss[Fs] = void 0, yd(ss), ss
      }
      add(ss) {
        if (this._itemIndex.has(ss)) return -1;
        const ds = this.$nextPosition++;
        this.$items.set(ds, ss), this._itemIndex.set(ss, ds);
        const xs = this[Vs].root;
        return void 0 !== ss[Vs] && ss[Vs].setParent(this, xs, ds), void 0 !== xs && cj(this, xs, ds), ds
      }
      remove(ss) {
        const ds = this._itemIndex.get(ss);
        if (void 0 === ds) return !1;
        this._itemIndex.delete(ss), this.$items.delete(ds);
        const xs = this[Vs].root;
        return void 0 !== xs && (Hj(this, xs, this[Xs], ds), void 0 !== ss[Vs] && xs.remove(ss[Vs])), !0
      }
      has(ss) {
        return this._itemIndex.has(ss)
      }
      clear() {
        const ss = this[Vs].root;
        if (void 0 !== ss) {
          ! function(ss, ds, xs) {
            const fs = ss._stream;
            if (void 0 !== fs) {
              fs.broadcastPending.clear();
              for (const ss of fs.sentBroadcast) fs.broadcastDeletes.add(ss);
              fs.sentBroadcast.clear(), ds.forEachActiveView((ss => {
                fs.pendingByView.get(ss.id)?.clear();
                const ds = fs.sentByView.get(ss.id);
                if (void 0 !== ds && ds.size > 0) {
                  let fs = ss.changes.get(xs);
                  void 0 === fs && (fs = new Map, ss.changes.set(xs, fs));
                  for (const ss of ds) fs.set(ss, Bs.DELETE);
                  ds.clear()
                }
              }))
            }
          }(this, ss, this[Xs]);
          for (const ds of this.$items.values()) void 0 !== ds[Vs] && ss.remove(ds[Vs])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ss) {
        for (const [ds, xs] of this.$items) ss(xs, ds, this)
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
      setIndex(ss, ds) {}
      getIndex(ss) {
        return ss
      } [Ks](ss) {
        return this.$items.get(ss)
      } [ws](ss) {
        const ds = this.$items.get(ss);
        void 0 !== ds && (this._itemIndex.delete(ds), this.$items.delete(ss))
      } [Ls]() {} [Os]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ss = [];
        return this.forEach((ds => {
          ss.push("function" === typeof ds?.toJSON ? ds.toJSON() : ds)
        })), ss
      }
      clone(ss) {
        if (ss) {
          return Object.assign(new Ex, this)
        }
        const ds = new Ex;
        return ds.maxPerTick = this.maxPerTick, this.forEach((ss => {
          ds.add("function" === typeof ss?.clone ? ss.clone() : ss)
        })), ds
      }
      _dropView(ss) {
        yj(this, ss)
      }
      _unregister() {}
    }
    ej("stream", {
      constructor: Ex
    });
    class qx {
      [es] = !0;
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
        if (ss && "object" === typeof ss && void 0 !== ss.array) throw new Error(Sj);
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

    function Nx(ss) {
      return null != ss && !0 === ss[es]
    }

    function Kx(ss) {
      return () => new qx(ss)
    }

    function wx(ss) {
      if (Nx(ss)) {
        const ds = ss._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof ds?`use the type name instead: t.array("${ds}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ss
    }

    function Lx(ss) {
      return new qx({
        quantized: Cj(ss)
      })
    }
    const Vx = Object.freeze({
        string: Kx("string"),
        number: Kx("number"),
        boolean: Kx("boolean"),
        int8: Kx("int8"),
        uint8: Kx("uint8"),
        int16: Kx("int16"),
        uint16: Kx("uint16"),
        int32: Kx("int32"),
        uint32: Kx("uint32"),
        int64: Kx("int64"),
        uint64: Kx("uint64"),
        float32: Kx("float32"),
        float64: Kx("float64"),
        bigint64: Kx("bigint64"),
        biguint64: Kx("biguint64"),
        ref: ss => new qx(ss),
        array: ss => new qx({
          array: wx(ss)
        }),
        map: ss => new qx({
          map: wx(ss)
        }),
        set: ss => new qx({
          set: wx(ss)
        }),
        collection: ss => new qx({
          collection: wx(ss)
        }),
        stream: ss => {
          const ds = new qx({
            stream: wx(ss)
          });
          return ds._stream = !0, ds
        },
        quantized: Lx,
        angle: ss => Lx({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ss?.bits ?? 16
        })
      }),
      Fx = -1;

    function ix(ss) {
      return oj.register(ss), ss
    }

    function Ox() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fx;
      return function(ds, xs) {
        const fs = Mj.initialize(ds.constructor);
        Mj.setTag(fs, xs, ss)
      }
    }

    function px(ss, ds) {
      const xs = Mj.initialize(ss.constructor);
      Mj.setUnreliable(xs, ds)
    }

    function ux(ss, ds) {
      const xs = Mj.initialize(ss.constructor);
      Mj.setPatchOnly(xs, ds)
    }

    function gx(ss, ds) {
      const xs = Mj.initialize(ss.constructor);
      Mj.setFullStateOnly(xs, ds)
    }

    function ex(ss, ds) {
      return function(xs, fs) {
        const Bs = xs.constructor;
        if (!ss) throw new Error(`${Bs.name}: @type() reference provided for "${fs}" is undefined. Make sure you don't have any circular dependencies.`);
        ss = Ij(ss, `${Bs.name}.${fs}`), oj.register(Bs);
        const Gs = Object.getPrototypeOf(Bs)[Symbol.metadata],
          Ys = Mj.initialize(Bs);
        let Xs = Ys[fs];
        if (void 0 !== Ys[Xs]) {
          if (Ys[Xs].deprecated) return;
          if (void 0 !== Ys[Xs].type) {
            const ss = new Error(`@colyseus/schema: Duplicate '${fs}' definition on '${Bs.name}'.\nCheck @type() annotation`);
            throw new Error(`${ss.message} ${ss.stack.split("\n")[4].trim()}`)
          }
        } else Xs = Ys[Ws] ?? (Gs && Gs[Ws]) ?? -1, Xs++;
        if (ds && ds.manual) Mj.addField(Ys, Xs, fs, ss, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: ds,
            childType: xs
          } = mj(ss);
          Mj.addField(Ys, Xs, fs, ss, Sx(fs, Xs, xs, ds))
        }
        Ys[Rs][fs] && Object.defineProperty(xs, fs, Ys[Rs][fs]), ("string" === typeof ss || Aj(ss)) && (Ys[bs] || Object.defineProperty(Ys, bs, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Ys[bs][Xs] = "string" === typeof ss ? xj[ss] : lj(ss.quantized))
      }
    }
    const Rx = {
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

    function Sx(ss, ds, xs, fs) {
      let Gs;
      return Gs = fs ? function(ss, ds, xs, fs) {
        const Gs = fs.constructor === Bx,
          Ys = fs.constructor === Yx;
        return function(ss) {
          const fs = this[gs],
            Xs = fs[ds];
          if (ss !== Xs) {
            if (void 0 !== ss && null !== ss) {
              if (!Gs || ss instanceof Bx)
                if (!Ys || ss instanceof Yx) ss[Fs] = xs;
                else {
                  const ds = new Yx;
                  if (ds[Fs] = xs, ss instanceof Map) ss.forEach(((ss, xs) => ds.set(xs, ss)));
                  else
                    for (const xs in ss) ds.set(xs, ss[xs]);
                  ss = ds
                }
              else {
                const ds = new Bx;
                ds[Fs] = xs, ds.push(...ss), ss = ds
              }
              const fs = this[Vs],
                Es = this.constructor;
              void 0 !== Xs && null !== Xs && Xs[Vs] ? (fs.root?.remove(Xs[Vs]), Es[rs](fs, ds, Bs.DELETE_AND_ADD)) : Es[rs](fs, ds, Bs.ADD), ss[Vs]?.setParent(this, fs.root, ds)
            } else void 0 !== Xs && null !== Xs && this[Vs].delete(ds);
            fs[ds] = ss
          }
        }
      }(0, ds, xs, fs) : "string" === typeof xs ? function(ss, ds, xs) {
        const fs = Rx[xs],
          Gs = "string" === xs,
          Ys = "boolean" === xs;
        return function(xs) {
          const Xs = this[gs],
            Es = Xs[ds];
          if (xs !== Es) {
            if (void 0 !== xs && null !== xs) {
              if (!Ys && void 0 !== fs && typeof xs !== fs && (!Gs || null !== xs)) {
                const ds = xs && xs.constructor ? ` (${xs.constructor.name})` : "";
                throw new dx(`a '${fs}' was expected, but '${JSON.stringify(xs)}'${ds} was provided in ${this.constructor.name}#${ss}`)
              }
              this.constructor[rs](this[Vs], ds, Bs.ADD)
            } else void 0 !== Es && null !== Es && this[Vs].delete(ds);
            Xs[ds] = xs
          }
        }
      }(ss, ds, xs) : Aj(xs) ? function(ss, ds, xs) {
        return function(fs) {
          const Gs = this[gs],
            Ys = Gs[ds];
          if (void 0 !== fs && null !== fs) {
            if ("number" !== typeof fs) throw new dx(`a 'number' was expected, but '${JSON.stringify(fs)}' was provided in ${this.constructor.name}#${ss}`);
            if ((fs = aj(xs, zj(xs, fs))) === Ys) return;
            this.constructor[rs](this[Vs], ds, Bs.ADD)
          } else {
            if (fs === Ys) return;
            void 0 !== Ys && null !== Ys && this[Vs].delete(ds)
          }
          Gs[ds] = fs
        }
      }(ss, ds, xs.quantized) : function(ss, ds, xs) {
        return function(fs) {
          const Gs = this[gs],
            Ys = Gs[ds];
          if (fs !== Ys) {
            if (void 0 !== fs && null !== fs) {
              xx(fs, xs, this, ss);
              const Gs = this[Vs],
                Xs = this.constructor;
              void 0 !== Ys && null !== Ys && Ys[Vs] ? (Gs.root?.remove(Ys[Vs]), Xs[rs](Gs, ds, Bs.DELETE_AND_ADD)) : Xs[rs](Gs, ds, Bs.ADD), fs[Vs]?.setParent(this, Gs.root, ds)
            } else void 0 !== Ys && null !== Ys && this[Vs].delete(ds);
            Gs[ds] = fs
          }
        }
      }(ss, ds, xs), {
        get: function() {
          return this[gs][ds]
        },
        set: Gs,
        enumerable: !0,
        configurable: !0
      }
    }

    function bx() {
      let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(ds, xs) {
        const fs = Mj.initialize(ds.constructor);
        Mj.setDeprecated(fs, xs), ss && (fs[Rs] ??= {}, fs[Rs][xs] = {
          get: function() {
            throw new Error(`${xs} is deprecated.`)
          },
          set: function(ss) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(ds, xs, fs[Rs][xs]))
      }
    }
    let Wx = !1;

    function cx(ss, ds, xs) {
      Wx || (Wx = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let fs in ds) ex(ds[fs], xs)(ss.prototype, fs);
      return ss
    }

    function Hx(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ux;
      if (null == ss || "object" !== typeof ss) throw new Error(`schema(): first argument must be a fields object (got ${typeof ss}).`);
      const fs = {},
        Bs = {},
        Gs = {},
        Ys = {},
        Xs = (ss, ds) => {
          if (ds.hasDefault)((ss, ds) => {
            "function" === typeof ds ? Ys[ss] = ds : ds && "function" === typeof ds.clone ? Ys[ss] = () => ds.clone() : Gs[ss] = ds
          })(ss, ds.default);
          else if (!ds.optional) {
            const xs = function(ss) {
              if (ss && "object" === typeof ss) {
                if (void 0 !== ss.array) return () => new Bx;
                if (void 0 !== ss.map) return () => new Yx;
                if (void 0 !== ss.set) return () => new rx;
                if (void 0 !== ss.collection) return () => new Xx;
                if (void 0 !== ss.stream) return () => new Ex
              } else if ("function" === typeof ss && Ux.is(ss) && (!ss.prototype.initialize || 0 === ss.prototype.initialize.length)) return () => new ss
            }(ds.type);
            xs && (Ys[ss] = xs)
          }
        },
        rs = {},
        Es = [],
        qs = [],
        Ns = {},
        Ks = [],
        ws = [],
        Ls = {},
        Vs = [];
      for (const gs in ss) {
        const xs = ss[gs],
          Gs = `schema(${ds?`'${ds}'`:""}): field '${gs}'`;
        if (Nx(xs)) {
          const ss = xs.toDefinition();
          if (ss.noSync) {
            if (void 0 !== ss.view || ss.unreliable || ss.patchOnly || ss.fullStateOnly || ss.stream) throw new Error(`${Gs} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Xs(gs, ss);
            continue
          }
          if (ss.patchOnly && ss.fullStateOnly) throw new Error(`${Gs} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const ds = Ij(ss.type, Gs);
          if ("function" === typeof ds && !Ux.is(ds)) throw new Error(`${Gs} is a synced ref to non-Schema class '${ds.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          fs[gs] = ds, void 0 !== ss.view && (rs[gs] = ss.view), ss.unreliable && Es.push(gs), ss.patchOnly && qs.push(gs), ss.deprecated && (Ns[gs] = ss.deprecatedThrows), ss.fullStateOnly && Ks.push(gs), ss.stream && ws.push(gs), void 0 !== ss.streamPriority && (Ls[gs] = ss.streamPriority), ss.optional && Vs.push(gs), Xs(gs, ss)
        } else {
          if ("function" !== typeof xs) throw new Error(`${Gs} must be a t.* builder, Schema subclass, or method (got ${typeof xs}).`);
          Ux.is(xs) ? (fs[gs] = xs, xs.prototype.initialize && 0 !== xs.prototype.initialize.length || (Ys[gs] = () => new xs)) : Bs[gs] = xs
        }
      }
      const Fs = ss => {
          for (const ds in Gs) ss[ds] = Gs[ds];
          for (const ds in Ys) ss[ds] = Ys[ds]()
        },
        is = () => {
          const ss = {};
          return Fs(ss), ss
        },
        Os = "function" === typeof Bs.initialize,
        ps = Bs.initialize ?? xs._initialize,
        us = class extends xs {
          constructor() {
            for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
            const Bs = ds[0];
            void 0 === Bs ? (super(), Fs(this)) : super(Object.assign(is(), Os ? (ss => {
              const ds = Object.keys(fs),
                xs = {};
              for (const fs in ss) ds.includes(fs) || (xs[fs] = ss[fs]);
              return xs
            })(Bs) : Bs)), ps && new.target === us && ps.apply(this, ds)
          }
        };
      ds && Object.defineProperty(us, "name", {
        value: ds
      }), Mj.setFields(us, fs), us._getDefaultValues = is, us._initialize = ps, Object.assign(us.prototype, Bs);
      for (const gs in rs) Ox(rs[gs])(us.prototype, gs);
      for (const gs of Es) px(us.prototype, gs);
      for (const gs of qs) ux(us.prototype, gs);
      for (const gs in Ns) bx(Ns[gs])(us.prototype, gs);
      if (Ks.length > 0 || ws.length > 0) {
        const ss = us[Symbol.metadata];
        for (const ds of Ks) Mj.setFullStateOnly(ss, ds);
        for (const ds of ws) Mj.setStream(ss, ds);
        for (const ds in Ls) Mj.setStreamPriority(ss, ds, Ls[ds])
      }
      if (Vs.length > 0) {
        const ss = us[Symbol.metadata];
        for (const ds of Vs) ss[ss[ds]].optional = !0
      }
      return us.extend = (ss, ds) => Hx(ss, ds, us), us
    }

    function vx(ss) {
      const ds = ss[Vs].root,
        xs = {
          ops: {},
          refs: []
        };
      let fs = ds.changes.next;
      for (; fs;) {
        const ss = fs.changeTree;
        void 0 !== ss ? (xs.refs.push(`refId#${ss.ref[Xs]}`), ss.forEach(((ss, ds) => {
          if (ss < 0 || !ds) return;
          const fs = Bs[ds];
          xs.ops[fs] || (xs.ops[fs] = 0), xs.ops[fs]++
        })), fs = fs.next) : fs = fs.next
      }
      return xs
    }
    class Ux {
      static[Es] = Cd;
      static[qs] = Dd;
      [Xs];
      [gs];
      static initialize(ss) {
        Object.defineProperty(ss, Vs, {
          value: new Ud(ss),
          enumerable: !1,
          writable: !0
        }), ss[gs] = []
      }
      static initializeForDecoder() {
        const ss = Object.create(this.prototype);
        return yd(ss), ss[gs] = [], ss
      }
      static reset(ss) {
        const ds = ss?.[Vs];
        if (void 0 === ds || "function" !== typeof ds.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== ds.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ss.constructor.name}) with multiple parents.`);
        ss[ps]()
      } [ps]() {
        const ss = this.constructor[Symbol.metadata],
          ds = ss?.[cs] ?? [],
          xs = this[gs];
        for (let fs = 0; fs < ds.length; fs++) {
          const ss = xs[ds[fs]];
          ss?.[ps]?.()
        }
        this[Vs].recycle(), this[Xs] = void 0
      }
      static is(ss) {
        const ds = ss[Symbol.metadata];
        return "object" === typeof ds && null !== ds
      }
      static isSchema(ss) {
        return "function" === typeof ss?.assign
      }
      static[rs](ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs.ADD;
        ss.change(ds, xs)
      }
      static[Ns](ss, ds, xs) {
        const fs = ss.constructor[Symbol.metadata],
          Bs = fs[ds]?.tag;
        return void 0 === xs ? void 0 === Bs : void 0 === Bs || (Bs === Fx ? xs.isChangeTreeVisible(ss[Vs]) : xs.hasTagOnTree(ss[Vs], Bs))
      }
      constructor(ss) {
        Ux.initialize(this), ss && Ux.assignProps(this, ss)
      }
      assign(ss) {
        return Ux.assignProps(this, ss), this
      }
      static assignProps(ss, ds) {
        const xs = ss.constructor[Symbol.metadata];
        if (xs && void 0 !== xs[Ws])
          for (let Bs = 0; Bs <= xs[Ws]; Bs++) {
            const fs = xs[Bs];
            if (!fs) continue;
            const Gs = ds[fs.name];
            void 0 !== Gs && (ss[fs.name] = Gs)
          }
        const fs = Object.keys(ds);
        for (let Bs = 0; Bs < fs.length; Bs++) {
          const Gs = fs[Bs];
          xs && void 0 !== xs[Gs] || (ss[Gs] = ds[Gs])
        }
      }
      restore(ss) {
        const ds = this.constructor[Symbol.metadata];
        for (const xs in ds) {
          const fs = ds[xs],
            Bs = fs.name,
            Gs = fs.type,
            Ys = ss[Bs];
          if (void 0 !== Ys && null !== Ys)
            if ("string" === typeof Gs) this[Bs] = Ys;
            else if (Ux.is(Gs)) {
            const ss = new Gs;
            ss.restore(Ys), this[Bs] = ss
          } else if ("object" === typeof Gs) {
            const ss = Object.keys(Gs)[0],
              ds = Gs[ss];
            if ("map" === ss) {
              const ss = this[Bs];
              for (const xs in Ys)
                if (Ux.is(ds)) {
                  const fs = new ds;
                  fs.restore(Ys[xs]), ss.set(xs, fs)
                } else ss.set(xs, Ys[xs])
            } else if ("array" === ss) {
              const ss = this[Bs];
              for (let xs = 0; xs < Ys.length; xs++)
                if (Ux.is(ds)) {
                  const fs = new ds;
                  fs.restore(Ys[xs]), ss.push(fs)
                } else ss.push(Ys[xs])
            }
          }
        }
        return this
      }
      setDirty(ss, ds) {
        const xs = this.constructor[Symbol.metadata];
        this[Vs].change(xs[xs[ss]].index, ds)
      }
      pauseTracking() {
        this[Vs].pause()
      }
      resumeTracking() {
        this[Vs].resume()
      }
      untracked(ss) {
        return this[Vs].untracked(ss)
      }
      get isTrackingPaused() {
        return this[Vs].paused
      }
      clone() {
        const ss = Object.create(this.constructor.prototype);
        Ux.initialize(ss);
        const ds = this.constructor[Symbol.metadata];
        for (const xs in ds) {
          const fs = ds[xs].name;
          "object" === typeof this[fs] && "function" === typeof this[fs]?.clone ? ss[fs] = this[fs].clone() : ss[fs] = this[fs]
        }
        return ss
      }
      toJSON() {
        const ss = {},
          ds = this.constructor[Symbol.metadata];
        for (const xs in ds) {
          const fs = ds[xs],
            Bs = fs.name;
          fs.deprecated || null === this[Bs] || "undefined" === typeof this[Bs] || (ss[Bs] = "function" === typeof this[Bs].toJSON ? this[Bs].toJSON() : this[Bs])
        }
        return ss
      }
      discardAllChanges() {
        this[Vs].discardAll()
      } [Ks](ss) {
        return this[this.constructor[Symbol.metadata][ss].name]
      } [ws](ss) {
        this[this.constructor[Symbol.metadata][ss].name] = void 0
      }
      static debugRefIds(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 ? arguments[3] : void 0,
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Gs = ds ? ` - ${JSON.stringify(ss.toJSON())}` : "",
          Ys = ss[Vs],
          rs = ss[Xs],
          Es = fs ? fs.root.refCount[rs] : Ys.refCount,
          qs = Es > 1 ? ` [\xd7${Es}]` : "";
        let Ns = `${function(ss){return new Array(ss).fill(0).map(((ds,xs)=>xs===ss-1?"\u2514\u2500 ":"   ")).join("")}(xs)}${Bs}${ss.constructor.name} (refId: ${rs})${qs}${Gs}\n`;
        return Ys.forEachChild(((Bs, Gs) => {
          let Ys = Gs;
          "number" === typeof Gs && ss.$indexes && (Ys = ss.$indexes.get(Gs) ?? Gs);
          const Xs = void 0 !== ss.forEach && void 0 !== Ys ? `["${Ys}"]: ` : "";
          Ns += this.debugRefIds(Bs.ref, ds, xs + 1, fs, Xs)
        })), Ns
      }
      static debugRefIdEncodingOrder(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const xs = [],
          fs = ss[Vs];
        if ("changes" === ds) {
          let ss = fs.root.changes?.next;
          for (; ss;) ss.changeTree && xs.push(ss.changeTree.ref[Xs]), ss = ss.next;
          return xs
        }
        const Bs = "allFilteredChanges" === ds,
          Gs = new Set,
          Ys = ss => {
            Gs.has(ss) || (Gs.add(ss), ss.isFiltered === Bs && xs.push(ss.ref[Xs]), ss.forEachChild(((ss, ds) => Ys(ss))))
          };
        return Ys(fs), xs
      }
      static debugRefIdsFromDecoder(ss) {
        return this.debugRefIds(ss.state, !1, 0, ss)
      }
      static debugChanges(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = ss[Vs],
          fs = ds ? "allChanges" : "changes";
        let Gs = `${ss.constructor.name} (${ss[Xs]}) -> .${fs}:\n`;
        return ds ? xs.forEachLive((ss => {
          Gs += `- [${ss}]: ADD (${JSON.stringify(xs.getValue(Number(ss),!0))})\n`
        })) : xs.forEach(((ss, ds) => {
          ss < 0 || !ds || (Gs += `- [${ss}]: ${Bs[ds]} (${JSON.stringify(xs.getValue(Number(ss),!1))})\n`)
        })), Gs
      }
    }
    Gs(Ux);
    const Tx = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class yx {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ss = {};
        for (const ds in this.changeTrees) ss[ds] = this.changeTrees[ds].refCount;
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
        this.types.hasFilters && (ss.flags & Hd || (ss.flags |= Hd, this.pendingFilterRefresh.push(ss)))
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
        const ds = ss.id;
        for (const xs of this.streamTrees) xs._dropView(ds)
      }
      forEachActiveView(ss) {
        for (const [ds, xs] of this.activeViews) {
          const fs = xs.deref();
          if (void 0 !== fs) ss(fs);
          else {
            this.activeViews.delete(ds);
            for (const ss of this.streamTrees) ss._dropView(ds)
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ss, this.nextUniqueId = ds
      }
      add(ss) {
        const ds = ss.ref;
        void 0 === ds[Xs] && (Tx.value = this.nextUniqueId++, Object.defineProperty(ds, Xs, Tx));
        const xs = ds[Xs],
          fs = void 0 === this.changeTrees[xs];
        fs && (this.changeTrees[xs] = ss), ss.needsRestage && (ss.needsRestage = !1, ss.forEachLiveWithCtx(ss, fd));
        const Bs = fs ? 0 : ss.refCount;
        return ss.refCount = Bs + 1, Bs > 0 && this.enqueueFilterRefresh(ss), fs
      }
      remove(ss) {
        const ds = ss.refCount - 1;
        if (ds <= 0) {
          if (ss.root = void 0, delete this.changeTrees[ss.ref[Xs]], ss.isStreamCollection) {
            const ds = ss.ref;
            ds._unregister?.(), this.unregisterStream(ds)
          }
          this.removeFromQueue(ss), this.removeFromUnreliableQueue(ss), ss.refCount = 0, ss.needsRestage = !0, ss.forEachChild(((ds, xs) => {
            ds.removeParent(ss.ref) && (void 0 === ds.parentRef || ds.refCount > 0 ? this.remove(ds) : this.moveNextToParent(ds))
          }))
        } else ss.refCount = ds, this.enqueueFilterRefresh(ss), this.recursivelyMoveNextToParent(ss);
        return ds
      }
      recursivelyMoveNextToParent(ss) {
        this.moveNextToParent(ss), ss.forEachChild(((ss, ds) => this.recursivelyMoveNextToParent(ss)))
      }
      moveNextToParent(ss) {
        ss.changesNode && this._moveNextToParentInList(this.changes, ss, ss.changesNode, "changesNode"), ss.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ss, ss.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ss, ds, xs, fs) {
        const Bs = ds.parent;
        if (!Bs || !Bs[Vs]) return;
        const Gs = Bs[Vs][fs];
        Gs && Gs !== xs && (xs.position > Gs.position || (xs.prev ? xs.prev.next = xs.next : ss.next = xs.next, xs.next ? xs.next.prev = xs.prev : ss.tail = xs.prev, xs.prev = ss.tail, xs.next = void 0, ss.tail.next = xs, ss.tail = xs, xs.position = ss.nextPosition++))
      }
      enqueueChangeTree(ss) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.changesNode) || (ss.changesNode = this._appendToList(this.changes, ss))
      }
      enqueueUnreliable(ss) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.unreliableChangesNode) || (ss.unreliableChangesNode = this._appendToList(this.unreliableChanges, ss))
      }
      _appendToList(ss, ds) {
        const xs = this._nodePool;
        let fs;
        return xs.length > 0 ? (fs = xs.pop(), fs.changeTree = ds, fs.next = void 0, fs.prev = void 0) : fs = {
          changeTree: ds,
          next: void 0,
          prev: void 0,
          position: 0
        }, ss.next ? (fs.prev = ss.tail, ss.tail.next = fs, ss.tail = fs) : (ss.nextPosition = 0, ss.next = fs, ss.tail = fs), fs.position = ss.nextPosition++, fs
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
      _removeNode(ss, ds, xs, fs) {
        return !(!xs || xs.changeTree !== ds) && (xs.prev ? xs.prev.next = xs.next : ss.next = xs.next, xs.next ? xs.next.prev = xs.prev : ss.tail = xs.prev, ds[fs] = void 0, this.releaseNode(xs), !0)
      }
    }

    function Zx(ss, ds) {
      if (-1 === ds || ds >= ss.length) return !1;
      const xs = ss.length - 1;
      for (let fs = ds; fs < xs; fs++) ss[fs] = ss[fs + 1];
      return ss.length = xs, !0
    }

    function Cx(ss, ds, xs) {
      const fs = ~xs,
        Bs = ss.changeTrees;
      for (const Gs in Bs) {
        const ss = Bs[Gs],
          xs = ss.visibleViews;
        void 0 !== xs && ds < xs.length && (xs[ds] &= fs);
        const Ys = ss.subscribedViews;
        void 0 !== Ys && ds < Ys.length && (Ys[ds] &= fs);
        const Xs = ss.tagViews;
        void 0 !== Xs && Xs.forEach((ss => {
          ds < ss.length && (ss[ds] &= fs)
        }))
      }
    }
    const Ax = new FinalizationRegistry((ss => {
      let {
        root: ds,
        id: xs,
        slot: fs,
        bit: Bs
      } = ss;
      Cx(ds, fs, Bs), ds.activeViews.delete(xs);
      for (const Gs of ds.streamTrees) Gs._dropView(xs);
      ds.releaseViewId(xs)
    }));

    function zx(ss) {
      if (void 0 === ss) return "undefined";
      if (null === ss) return "null";
      const ds = typeof ss;
      return "string" === ds ? JSON.stringify(ss.length > 30 ? `${ss.slice(0,30)}\u2026` : ss) : "object" !== ds && "function" !== ds ? `${ds} ${String(ss)}` : Array.isArray(ss) ? `Array(${ss.length})` : ss.constructor?.name ?? "Object"
    }
    class ax {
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
        void 0 === this._root && (this._root = ss, this.id = ss.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ss.registerView(this), Ax.register(this, {
          root: ss,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), Cx(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Ax.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ss) {
        const ds = ss.visibleViews,
          xs = this._slot;
        return void 0 !== ds && xs < ds.length && 0 !== (ds[xs] & this._bit)
      }
      markVisible(ss) {
        const ds = this._slot;
        let xs = ss.visibleViews;
        for (void 0 === xs && (xs = ss.visibleViews = []); xs.length <= ds;) xs.push(0);
        xs[ds] |= this._bit
      }
      unmarkVisible(ss) {
        const ds = ss.visibleViews;
        if (void 0 === ds) return;
        const xs = this._slot;
        xs < ds.length && (ds[xs] &= ~this._bit)
      }
      isSubscribed(ss) {
        const ds = ss.subscribedViews,
          xs = this._slot;
        return void 0 !== ds && xs < ds.length && 0 !== (ds[xs] & this._bit)
      }
      _setSubscribed(ss) {
        const ds = this._slot;
        let xs = ss.subscribedViews;
        for (void 0 === xs && (xs = ss.subscribedViews = []); xs.length <= ds;) xs.push(0);
        xs[ds] |= this._bit
      }
      _clearSubscribed(ss) {
        const ds = ss.subscribedViews;
        if (void 0 === ds) return;
        const xs = this._slot;
        xs < ds.length && (ds[xs] &= ~this._bit)
      }
      hasTagOnTree(ss, ds) {
        const xs = ss.tagViews;
        if (void 0 === xs) return !1;
        const fs = this._slot,
          Bs = this._bit;
        for (let Gs = ds; 0 !== Gs; Gs &= Gs - 1) {
          const ss = xs.get(Gs & -Gs);
          if (void 0 !== ss && fs < ss.length && 0 !== (ss[fs] & Bs)) return !0
        }
        return !1
      }
      addTag(ss, ds) {
        if (ds === Fx) return;
        let xs = ss.tagViews;
        void 0 === xs && (xs = ss.tagViews = new Map);
        const fs = this._slot,
          Bs = this._bit;
        for (let Gs = ds; Gs > 0; Gs &= Gs - 1) {
          const ss = Gs & -Gs;
          let ds = xs.get(ss);
          for (void 0 === ds && (ds = [], xs.set(ss, ds)); ds.length <= fs;) ds.push(0);
          ds[fs] |= Bs
        }
      }
      removeTag(ss, ds) {
        if (ds === Fx) return;
        const xs = ss.tagViews;
        if (void 0 === xs) return;
        const fs = this._slot,
          Bs = ~this._bit;
        for (let Gs = ds; Gs > 0; Gs &= Gs - 1) {
          const ss = xs.get(Gs & -Gs);
          void 0 !== ss && fs < ss.length && (ss[fs] &= Bs)
        }
      }
      removeAllTagsOnTree(ss) {
        const ds = ss.tagViews;
        if (void 0 === ds) return;
        const xs = this._slot,
          fs = ~this._bit;
        ds.forEach((ss => {
          xs < ss.length && (ss[xs] &= fs)
        }))
      }
      add(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fx,
          xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ss, ds, xs, !1)
      }
      _addImmediate(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fx;
        this._add(ss, ds, !0, !0)
      }
      _add(ss, ds, xs, fs) {
        const Gs = ss?.[Vs];
        if (!Gs) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${zx(ss)}`), !1;
        const Ys = Gs.parent;
        if (!Ys && 0 !== ss[Xs]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Gs.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Gs.root && this._bindRoot(Gs.root);
        const rs = Ys?.[Vs];
        if (!fs && rs?.isStreamCollection) return Tj(Ys, this.id, Gs.parentIndex), !0;
        const Es = ss.constructor[Symbol.metadata],
          qs = this.isVisible(Gs);
        if (!this.iterable || !xs || qs && -1 !== this.items.indexOf(ss) || this.items.push(ss), this.markVisible(Gs), xs && Ys && this.addParentOf(Gs, ds), !fs && Gs.isStreamCollection) return !0;
        if (ds === Fx && Gs.isNew) return this._markSubtreeVisible(Gs, ds), !1;
        let Ns = this.changes.get(ss[Xs]);
        void 0 === Ns && (Ns = new Map, this.changes.set(ss[Xs], Ns));
        let Ks = !1;
        const ws = Gs.encDescriptor.tags;
        if (Gs.forEachChild(((ss, xs) => {
            const fs = ws[xs];
            if (void 0 !== fs) {
              if (!(fs === Fx || ds !== Fx && 0 !== (fs & ds))) return
            }
            this.add(ss.ref, ds, !1) && (Ks = !0)
          })), ds !== Fx) {
          this.addTag(Gs, ds);
          const ss = Es?.[vs];
          if (void 0 !== ss)
            for (let xs = ds; xs > 0; xs &= xs - 1) ss[xs & -xs]?.forEach((ss => {
              Gs.getChange(ss) !== Bs.DELETE && Ns.set(ss, Bs.ADD)
            }))
        }
        if ((ds === Fx || !qs) && (!Gs.isNew || Ks))
          if (Gs.isArray && "string" !== typeof Gs.refTarget[Fs]) Gs.refTarget.items.length > 0 && (Ns.set(-1, Bs.ADD), Ks = !0);
          else {
            const ss = Gs.encDescriptor.tags;
            Gs.forEachLive((xs => {
              const fs = ss[xs];
              (void 0 === fs || fs === Fx || ds !== Fx && 0 !== (fs & ds)) && (Ns.set(xs, Bs.ADD), Ks = !0)
            }))
          } return Ks
      }
      _markSubtreeVisible(ss, ds) {
        const xs = ss.encDescriptor.tags;
        ss.forEachChild(((ss, fs) => {
          const Bs = xs[fs];
          if (void 0 !== Bs) {
            if (!(Bs === Fx || ds !== Fx && 0 !== (Bs & ds))) return
          }
          ss.isNew ? (this.markVisible(ss), this._markSubtreeVisible(ss, ds)) : this._add(ss.ref, ds, !1, !1)
        }))
      }
      addParentOf(ss, ds) {
        const xs = ss.parent[Vs],
          fs = ss.parentIndex;
        this.isVisible(xs) || this.markVisible(xs);
        const Gs = xs.parent?.[Vs];
        if (Gs && this.addParentOf(xs, ds), xs.hasFilteredFields && xs.getChange(fs) !== Bs.DELETE) {
          let Gs = this.changes.get(xs.ref[Xs]);
          void 0 === Gs && (Gs = new Map, this.changes.set(xs.ref[Xs], Gs));
          const Ys = xs.encDescriptor.tags[fs];
          void 0 !== Ys && Ys !== Fx && 0 !== (Ys & ds) && this.addTag(xs, ds), Gs.set(xs.isArray ? ss : fs, Bs.ADD)
        }
      }
      _touchAncestorsOf(ss) {
        let ds = ss.parent?.[Vs];
        if (void 0 === ds) return;
        const xs = [];
        for (; void 0 !== ds;) {
          if (ds.hasFilteredFields) {
            const ss = ds.ref[Xs];
            if (this.changes.has(ss)) break;
            xs.push(ds)
          }
          ds = ds.parent?.[Vs]
        }
        for (let fs = xs.length - 1; fs >= 0; fs--) this.changes.set(xs[fs].ref[Xs], new Map)
      }
      remove(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fx,
          xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fs = ss?.[Vs];
        if (!fs) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${zx(ss)}`), this;
        const Gs = fs.parent?.[Vs];
        if (Gs?.isStreamCollection) return this.unmarkVisible(fs), this.iterable && !xs && Zx(this.items, this.items.indexOf(ss)),
          function(ss, ds, xs, fs, Gs) {
            const Ys = ss._stream;
            if (void 0 === Ys) return !1;
            const Xs = Ys.pendingByView.get(ds);
            if (Xs?.has(fs)) return Xs.delete(fs), !1;
            const rs = Ys.sentByView.get(ds);
            if (rs?.has(fs)) {
              rs.delete(fs);
              let ss = Gs.get(xs);
              return void 0 === ss && (ss = new Map, Gs.set(xs, ss)), ss.set(fs, Bs.DELETE), !0
            }
          }(fs.parent, this.id, fs.parent[Xs], fs.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(fs), this;
        if (fs.isStreamCollection) {
          this.unmarkVisible(fs), this.iterable && !xs && Zx(this.items, this.items.indexOf(ss));
          const ds = fs.ref,
            Gs = ds._stream;
          if (void 0 !== Gs) {
            Gs.pendingByView.get(this.id)?.clear();
            const ss = Gs.sentByView.get(this.id);
            if (void 0 !== ss && ss.size > 0) {
              const xs = ds[Xs];
              let fs = this.changes.get(xs);
              void 0 === fs && (fs = new Map, this.changes.set(xs, fs));
              for (const ds of ss) fs.set(ds, Bs.DELETE);
              ss.clear()
            }
          }
          return this
        }
        this.unmarkVisible(fs), this.iterable && !xs && Zx(this.items, this.items.indexOf(ss));
        const Ys = fs.ref,
          rs = Ys.constructor[Symbol.metadata],
          Es = Ys[Xs];
        this._touchAncestorsOf(fs);
        let qs = this.changes.get(Es);
        if (void 0 === qs && (qs = new Map, this.changes.set(Es, qs)), ds === Fx) {
          const ss = fs.parent;
          if (ss && !Mj.isValidInstance(ss) && fs.isFiltered) {
            const ds = Gs.isArray ? fs : fs.parentIndex,
              xs = ss[Xs];
            let Ys = this.changes.get(xs);
            void 0 === Ys ? (Ys = new Map, this.changes.set(xs, Ys)) : Ys.get(ds) === Bs.ADD && this._dropPendingEntries(fs), Ys.set(ds, Bs.DELETE), this._recursiveDeleteVisibleChangeTree(fs)
          } else rs?.[Hs]?.forEach((ss => this._removeViewField(fs, qs, ss)))
        } else {
          const ss = rs?.[vs];
          if (void 0 !== ss)
            for (let xs = ds; xs > 0; xs &= xs - 1) ss[xs & -xs]?.forEach((ss => this._removeViewField(fs, qs, ss)))
        }
        return void 0 === ds ? this.removeAllTagsOnTree(fs) : this.removeTag(fs, ds), this
      }
      has(ss) {
        return this.isVisible(ss[Vs])
      }
      hasTag(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fx;
        return this.hasTagOnTree(ss[Vs], ds)
      }
      subscribe(ss, ds) {
        const xs = ss?.[Vs];
        if (!xs) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${zx(ss)}`), this;
        if (void 0 === this._root && void 0 !== xs.root && this._bindRoot(xs.root), void 0 !== ds)
          if (xs.isStreamCollection) {
            const xs = Wj(ss);
            null === ds ? xs.priorityByView?.delete(this.id) : (xs.priorityByView ??= new Map).set(this.id, ds)
          } else {
            const ds = ss?.constructor?.name ?? "collection",
              fs = xs.parent;
            if (void 0 === fs) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${ds} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ss = fs?.constructor?.[Symbol.metadata]?.[xs.parentIndex]?.name,
                Bs = ss ? `${fs.constructor.name}#${ss}` : ds;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Bs} is a ${ds}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(xs)) return this;
        const fs = void 0 !== xs.parent && !this.isVisible(xs);
        if (fs ? (this.addParentOf(xs, Fx), this._add(ss, Fx, !1, !1)) : this.markVisible(xs), this._setSubscribed(xs), xs.isStreamCollection) {
          const ds = ss;
          xs.forEachChild(((ss, xs) => {
            Tj(ds, this.id, xs)
          }))
        } else fs || xs.forEachChild((ss => {
          this.markVisible(ss)
        }));
        return this
      }
      unsubscribe(ss) {
        const ds = ss?.[Vs];
        if (!ds) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${zx(ss)}`), this;
        if (!this.isSubscribed(ds)) return this;
        this._clearSubscribed(ds);
        const xs = ds.ref[Xs];
        if (ds.isStreamCollection) {
          const ds = ss._stream;
          if (void 0 !== ds) {
            ds.pendingByView.get(this.id)?.clear();
            const ss = ds.sentByView.get(this.id);
            if (void 0 !== ss && ss.size > 0) {
              let ds = this.changes.get(xs);
              void 0 === ds && (ds = new Map, this.changes.set(xs, ds));
              for (const xs of ss) ds.set(xs, Bs.DELETE);
              ss.clear()
            }
          }
        } else {
          const ss = ds.isArray;
          let fs = this.changes.get(xs);
          ds.forEachChild(((ds, Gs) => {
            void 0 === fs && (fs = new Map, this.changes.set(xs, fs)), fs.set(ss ? ds : Gs, Bs.DELETE), this.unmarkVisible(ds)
          }))
        }
        return this.unmarkVisible(ds), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ss = 0, ds = this.items.length; ss < ds; ss++) this.remove(this.items[ss], Fx, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ss) {
        let ds = this.isVisible(ss);
        if (!ds && ss.isVisibilitySharedWithParent)
          if (this.isVisible(ss.parent[Vs])) this.markVisible(ss), ds = !0;
          else
            for (let xs = ss.extraParents; void 0 !== xs; xs = xs.next) {
              const fs = xs.ref[Vs];
              if (fs.isFiltered && this.isVisible(fs)) {
                this.markVisible(ss), ds = !0;
                break
              }
            }
        return ds
      }
      _recursiveDeleteVisibleChangeTree(ss) {
        ss.forEachChild((ss => {
          this.unmarkVisible(ss), this._recursiveDeleteVisibleChangeTree(ss)
        }))
      }
      _dropPendingEntries(ss) {
        this.changes.delete(ss.ref[Xs]), ss.forEachChild((ss => this._dropPendingEntries(ss)))
      }
      _removeViewField(ss, ds, xs) {
        const fs = ds.get(xs) === Bs.ADD;
        ds.set(xs, Bs.DELETE);
        const Gs = ss.ref[ss.encDescriptor.names[xs]],
          Ys = Gs?.[Vs];
        Ys && (this.unmarkVisible(Ys), this._recursiveDeleteVisibleChangeTree(Ys), fs && this._dropPendingEntries(Ys))
      }
    }

    function lx(ss) {
      ss.structSwitchEmitted || (ss.shouldEmitSwitch && (ss.buffer[ss.it.offset++] = 255, xj.number(ss.buffer, ss.ref[Xs], ss.it)), ss.structSwitchEmitted = !0)
    }

    function ox(ss, ds) {
      Qx(ss, ds, Bs.ADD)
    }

    function mx(ss, ds) {
      if (ds._fullSyncGen === ss.gen) return;
      ds._fullSyncGen = ss.gen;
      if (!ss.hasView || ss.view.isChangeTreeVisible(ds)) {
        const xs = ds.encDescriptor;
        ss.changeTree = ds, ss.ref = ds.ref, ss.encoder = xs.encoder, ss.filter = xs.filter, ss.metadata = xs.metadata, ss.treeIsFiltered = ds.isFiltered, ss.isSchema = xs.isSchema, ss.filterBitmask = xs.filterBitmask, ss.tags = xs.tags, ss.structSwitchEmitted = !1, ss.shouldEmitSwitch = ss.hasView || ss.it.offset > ss.initialOffset || ds !== ss.rootChangeTree, ds.isArray && ds.collDirty.size > 0 && (ds.flags |= 512), Bd(ds, ss, ox)
      }
      Od(ds, ss, Ix)
    }

    function Ix(ss, ds, xs) {
      mx(ss, ds)
    }

    function Qx(ss, ds, xs) {
      if (ds < 0) {
        if (ss.treeIsFiltered !== ss.emitFiltered) return;
        return lx(ss), void(ss.buffer[ss.it.offset++] = 255 & Math.abs(ds))
      }
      if ((ss.isSchema ? ss.treeIsFiltered || (ds < 32 ? 0 !== (ss.filterBitmask & 1 << ds) : void 0 !== ss.tags[ds]) : ss.treeIsFiltered) !== ss.emitFiltered) return;
      const fs = ss.isEncodeAll ? Bs.ADD : xs;
      void 0 !== fs && (void 0 === ss.filter || ss.filter(ss.ref, ds, ss.view)) && (lx(ss), ss.encoder(ss.self, ss.buffer, ss.changeTree, ds, fs, ss.it, ss.isEncodeAll, ss.hasView, ss.metadata))
    }

    function kx(ss, ds) {
      const xs = new Uint8Array(ss.length + ds.length);
      return xs.set(ss, 0), xs.set(ds, ss.length), xs
    }
    class Px {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Px.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ss, ds) {
        this.context = oj.cache(ss.constructor), this.root = ds ?? new yx(this.context), this.setState(ss)
      }
      setState(ss) {
        this.state = ss, this.state[Vs].setRoot(this.root)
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
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.offset;
        return this._encodeChannel(ss, ds, xs, fs, !1)
      }
      encodeUnreliable() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.offset;
        return this._encodeChannel(ss, ds, xs, fs, !0)
      }
      _encodeChannel(ss, ds, xs, fs, Bs) {
        this.root.pendingFilterRefresh.length > 0 && Yd(this.root);
        const Gs = void 0 !== ds,
          Ys = this.state[Vs],
          Xs = this._encodeCtx;
        Xs.self = this, Xs.buffer = xs, Xs.it = ss, Xs.view = ds, Xs.isEncodeAll = !1, Xs.hasView = Gs, Xs.emitFiltered = Gs;
        let rs = Bs ? this.root.unreliableChanges : this.root.changes;
        for (; rs = rs.next;) {
          const xs = rs.changeTree;
          if (Gs && !ds.isChangeTreeVisible(xs)) continue;
          const Es = Bs ? xs.unreliableRecorder : xs;
          if (!Es || !Es.has()) continue;
          const qs = xs.encDescriptor;
          Xs.changeTree = xs, Xs.ref = xs.ref, Xs.encoder = qs.encoder, Xs.filter = qs.filter, Xs.metadata = qs.metadata, Xs.treeIsFiltered = xs.isFiltered, Xs.isSchema = qs.isSchema, Xs.filterBitmask = qs.filterBitmask, Xs.tags = qs.tags, Xs.structSwitchEmitted = !1, Xs.isRootTree = xs === Ys, Xs.shouldEmitSwitch = Gs || ss.offset > fs || !Xs.isRootTree, Es.forEachWithCtx(Xs, Qx)
        }
        return Bs || Gs || !this._isStreamBroadcastMode || this._emitStreamBroadcast(xs, ss), ss.offset > xs.byteLength ? (xs = this._resizeBuffer(xs, ss.offset), ss.offset = fs, this._encodeChannel(ss, ds, xs, fs, Bs)) : xs.subarray(0, ss.offset)
      }
      encodeFullSync(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ss.offset;
        this.root.pendingFilterRefresh.length > 0 && Yd(this.root);
        const Gs = void 0 !== fs,
          Ys = this.state[Vs],
          Xs = this._encodeCtx;
        return Xs.self = this, Xs.buffer = ds, Xs.it = ss, Xs.view = fs, Xs.isEncodeAll = !0, Xs.hasView = Gs, Xs.emitFiltered = xs, Xs.gen = ++this._fullSyncGen, Xs.initialOffset = Bs, Xs.rootChangeTree = Ys, mx(Xs, Ys), ss.offset > ds.byteLength ? (ds = this._resizeBuffer(ds, ss.offset), ss.offset = Bs, this.encodeFullSync(ss, ds, xs, fs, Bs)) : ds.subarray(0, ss.offset)
      }
      _resizeBuffer(ss, ds) {
        const xs = Math.ceil(ds / Px.BUFFER_SIZE) * Px.BUFFER_SIZE,
          fs = new Uint8Array(xs);
        return fs.set(ss), ss === this.sharedBuffer && (this.sharedBuffer = fs), fs
      }
      encodeAll() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ss, ds, !1)
      }
      encodeAllView(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Bs = xs.offset;
        return fs = this.encodeFullSync(xs, fs, !0, ss, Bs), kx(fs.subarray(0, ds), fs.subarray(Bs, xs.offset))
      }
      ensureCapacity(ss, ds) {
        if (ds + Px.BUFFER_SIZE <= ss.byteLength) return ss;
        const xs = Math.ceil((ds + Px.BUFFER_SIZE) / Px.BUFFER_SIZE) * Px.BUFFER_SIZE,
          fs = new Uint8Array(xs);
        return fs.set(ss.subarray(0, ds)), ss === this.sharedBuffer && (this.sharedBuffer = fs), fs
      }
      encodeView(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Gs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Ys = xs.offset;
        this._emitStreamPriority(ss);
        for (const rs of ss.changes.keys()) {
          const ds = ss.changes.get(rs),
            Gs = this.root.changeTrees[rs];
          if (void 0 === Gs) {
            ss.changes.delete(rs);
            continue
          }
          if (0 === ds.size) continue;
          const Ys = Gs.encDescriptor,
            Es = Ys.encoder,
            qs = Ys.metadata,
            Ns = Gs.ref,
            ws = Gs.refTarget;
          fs = this.ensureCapacity(fs, xs.offset), fs[xs.offset++] = 255, xj.number(fs, Ns[Xs], xs);
          for (const [rs, Ls] of ds) {
            let ds;
            if (-1 === rs) {
              const ss = ws.tmpItems,
                ds = ws.deletedIndexes;
              for (let Ys = 0; Ys < ss.length; Ys++) void 0 !== ss[Ys] && !0 !== ds[Ys] && Es(this, fs, Gs, Ys, Bs.ADD, xs, !1, !0, qs);
              continue
            }
            if ("number" === typeof rs) ds = rs;
            else {
              const xs = rs.indexInParent(Ns);
              if (void 0 === xs) continue;
              if (ds = xs, Ls === Bs.ADD && Gs.getChange(ds) === Bs.DELETE) {
                ss.changes.delete(rs.ref[Xs]);
                continue
              }
            }
            Es(this, fs, Gs, ds, void 0 !== ws[Ks](ds) && Ls || Bs.DELETE, xs, !1, !0, qs)
          }
        }
        return ss.changes.clear(), fs = this.encode(xs, ss, fs), Gs ? kx(fs.subarray(0, ds), fs.subarray(Ys, xs.offset)) : fs.subarray(Ys, xs.offset)
      }
      encodeUnreliableView(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Bs = xs.offset;
        return fs = this.encodeUnreliable(xs, ss, fs, Bs), kx(fs.subarray(0, ds), fs.subarray(Bs, xs.offset))
      }
      _emitStreamBroadcast(ss, ds) {
        const xs = this.root.streamTrees;
        for (const fs of xs) {
          const xs = fs,
            Gs = xs[Vs],
            Ys = xs[Xs];
          if (void 0 === Ys) continue;
          const rs = xs._stream,
            Es = rs.broadcastDeletes,
            qs = rs.broadcastPending,
            Ns = rs.sentBroadcast,
            ws = Es.size > 0,
            Ls = qs.size > 0,
            Fs = Gs.encDescriptor,
            is = Fs.encoder,
            Os = Fs.metadata;
          if (ws || Ls) {
            if (ss[ds.offset++] = 255, xj.number(ss, Ys, ds), ws) {
              for (const xs of Es) is(this, ss, Gs, xs, Bs.DELETE, ds, !1, !1, Os);
              Es.clear()
            }
            const fs = rs.maxPerTick,
              Ls = [];
            let Fs = 0;
            const ps = [];
            for (const Ys of qs) {
              if (Fs >= fs) break;
              const Xs = xs[Ks](Ys);
              void 0 !== Xs ? (is(this, ss, Gs, Ys, Bs.ADD, ds, !1, !1, Os), Ns.add(Ys), Ls.push(Xs), ps.push(Ys), Fs++) : ps.push(Ys)
            }
            for (const ss of ps) qs.delete(ss);
            for (const xs of Ls) {
              const fs = xs[Vs];
              if (void 0 === fs) continue;
              const Gs = xs[Xs];
              if (void 0 === Gs) continue;
              ss[ds.offset++] = 255, xj.number(ss, Gs, ds);
              const Ys = fs.encDescriptor,
                rs = Ys.encoder,
                Es = Ys.metadata;
              fs.forEachLive((xs => {
                Mj.hasUnreliableAtIndex(Es, xs) || rs(this, ss, fs, xs, Bs.ADD, ds, !1, !1, Es)
              }))
            }
          }
          for (const fs of Ns) {
            const Bs = xs[Ks](fs);
            if (void 0 === Bs) continue;
            const Gs = Bs[Vs];
            if (void 0 === Gs || !Gs.has()) continue;
            const Ys = Bs[Xs];
            if (void 0 === Ys) continue;
            ss[ds.offset++] = 255, xj.number(ss, Ys, ds);
            const rs = Gs.encDescriptor,
              Es = rs.encoder,
              qs = rs.metadata;
            Gs.forEach(((xs, fs) => {
              xs < 0 || Mj.hasUnreliableAtIndex(qs, xs) || Es(this, ss, Gs, xs, fs, ds, !1, !1, qs)
            }))
          }
        }
      }
      _emitStreamPriority(ss) {
        const ds = this.root.streamTrees;
        if (0 === ds.size) return;
        const xs = ss.id;
        for (const fs of ds) {
          const ds = fs,
            Gs = ds._stream,
            Ys = Gs.pendingByView.get(xs);
          if (void 0 === Ys || 0 === Ys.size) continue;
          const rs = Gs.priorityByView?.get(xs),
            Es = void 0 !== rs,
            qs = Gs.priority,
            Ns = Gs.maxPerTick,
            ws = [],
            Ls = [];
          if (Es || void 0 !== qs) {
            const xs = [],
              fs = [];
            let Bs = 0;
            for (const Gs of Ys) {
              const Ys = ds[Ks](Gs);
              if (void 0 === Ys) {
                Ls.push(Gs);
                continue
              }
              const Xs = Es ? rs(Ys) : qs(ss, Ys);
              if (Bs < Ns) {
                let ss = Bs++;
                for (; ss > 0 && fs[ss - 1] < Xs;) fs[ss] = fs[ss - 1], xs[ss] = xs[ss - 1], ss--;
                fs[ss] = Xs, xs[ss] = Gs
              } else if (Xs > fs[Ns - 1]) {
                let ss = Ns - 1;
                for (; ss > 0 && fs[ss - 1] < Xs;) fs[ss] = fs[ss - 1], xs[ss] = xs[ss - 1], ss--;
                fs[ss] = Xs, xs[ss] = Gs
              }
            }
            for (let ss = 0; ss < Bs; ss++) ws.push(xs[ss])
          } else
            for (const ss of Ys) {
              if (ws.length >= Ns) break;
              ws.push(ss)
            }
          for (const ss of Ls) Ys.delete(ss);
          const Fs = ws.length;
          let is = Gs.sentByView.get(xs);
          void 0 === is && (is = new Set, Gs.sentByView.set(xs, is));
          for (let xs = 0; xs < Fs; xs++) {
            const fs = ws[xs],
              Gs = ds[Ks](fs);
            if (void 0 === Gs) {
              Ys.delete(fs);
              continue
            }
            ss._addImmediate(Gs);
            const rs = Gs[Vs];
            if (void 0 !== rs) {
              const ds = Gs[Xs];
              let xs = ss.changes.get(ds);
              void 0 === xs && (xs = new Map, ss.changes.set(ds, xs));
              const fs = rs.metadata;
              rs.forEachLive((ss => {
                Mj.hasUnreliableAtIndex(fs, ss) || xs.set(ss, Bs.ADD)
              }))
            }
            Ys.delete(fs), is.add(fs)
          }
        }
      }
      discardChanges() {
        const ss = this.root.changes;
        let ds = ss.next;
        const xs = this.root;
        for (; ds;) {
          const ss = ds.next;
          ds.changeTree.endEncode(), xs.releaseNode(ds), ds = ss
        }
        ss.next = void 0, ss.tail = void 0
      }
      discardUnreliableChanges() {
        const ss = this.root.unreliableChanges;
        let ds = ss.next;
        const xs = this.root;
        for (; ds;) {
          const ss = ds.next;
          ds.changeTree.endEncodeUnreliable(), xs.releaseNode(ds), ds = ss
        }
        ss.next = void 0, ss.tail = void 0
      }
      tryEncodeTypeId(ss, ds, xs, fs) {
        const Bs = this.context.getTypeId(ds),
          Gs = this.context.getTypeId(xs);
        void 0 !== Gs ? Bs !== Gs && (ss[fs.offset++] = 213, xj.number(ss, Gs, fs)) : console.warn(`@colyseus/schema WARNING: Class "${xs.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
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
        const ds = 0 === ss.activeViews.size;
        for (const xs of ss.streamTrees)
          if (ds ? Uj(xs) : vj(xs, ss)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class nx extends Error {
      constructor(ss) {
        super(ss), this.name = "DecodingWarning"
      }
    }
    const Mx = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class tx {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ss, ds) {
        let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ss, ds), void 0 === ds[Xs] ? (Mx.value = ss, Object.defineProperty(ds, Xs, Mx)) : ds[Xs] !== ss && (ds[Xs] = ss), xs && (this.refCount[ss] = (this.refCount[ss] || 0) + 1), this.deletedRefs.has(ss) && this.deletedRefs.delete(ss)
      }
      removeRef(ss) {
        const ds = this.refCount[ss];
        if (void 0 !== ds)
          if (0 !== ds)(this.refCount[ss] = ds - 1) <= 0 && this.deletedRefs.add(ss);
          else try {
            const ds = this.refs.get(ss);
            throw new nx(`trying to remove refId '${ss}' with 0 refCount (${ds.constructor.name}: ${JSON.stringify(ds)})`)
          } catch (Xf) {
            console.warn(Xf)
          } else try {
            throw new nx("trying to remove refId that doesn't exist: " + ss)
          } catch (Xf) {
            console.warn(Xf)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ss => {
          if (this.refCount[ss] > 0) return;
          const ds = this.refs.get(ss),
            xs = ds.constructor[Symbol.metadata];
          if (null != xs)
            for (const fs in xs) {
              const ss = ds[xs[fs].name];
              if ("object" === typeof ss && ss) {
                const ds = ss[Xs];
                void 0 === ds || this.deletedRefs.has(ds) || this.removeRef(ds)
              }
            } else "function" === typeof ds[Fs] && Array.from(ds.values()).forEach((ss => {
              const ds = ss[Xs];
              void 0 === ds || this.deletedRefs.has(ds) || this.removeRef(ds)
            }));
          this.refs.delete(ss), delete this.refCount[ss], delete this.callbacks[ss]
        })), this.deletedRefs.clear()
      }
      addCallback(ss, ds, xs) {
        if (void 0 === ss) {
          const ss = "number" === typeof ds ? Bs[ds] : ds;
          throw new Error(`Can't addCallback on '${ss}' (refId is undefined)`)
        }
        return this.callbacks[ss] || (this.callbacks[ss] = {}), this.callbacks[ss][ds] || (this.callbacks[ss][ds] = []), this.callbacks[ss][ds].push(xs), () => this.removeCallback(ss, ds, xs)
      }
      removeCallback(ss, ds, xs) {
        const fs = this.callbacks?.[ss]?.[ds]?.indexOf(xs);
        void 0 !== fs && -1 !== fs && Zx(this.callbacks[ss][ds], fs)
      }
    }
    class hx {
      context;
      state;
      root;
      currentRefId = 0;
      nD;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ss, ds) {
        this.setState(ss), this.context = ds || new oj(ss.constructor)
      }
      setState(ss) {
        this.state = ss, this.root = new tx, this.root.addRef(0, ss)
      }
      decode(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Bs = void 0 !== this.nD ? [] : null,
          Gs = this.root,
          Ys = ss.byteLength;
        let Xs = xs.constructor[qs];
        for (this.currentRefId = 0; ds.offset < Ys;) {
          if (ss[ds.offset] == fs) {
            ds.offset++, xs[us]?.();
            const fs = pj.number(ss, ds),
              Bs = Gs.refs.get(fs);
            Bs ? (xs = Bs, Xs = xs.constructor[qs], this.currentRefId = fs) : (console.error(`"refId" not found: ${fs}`, {
              previousRef: xs,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ss, ds, Ys));
            continue
          } - 1 !== Xs(this, ss, ds, xs, Bs) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ss, ds, Ys))
        }
        return xs[us]?.(), null !== this.resyncVisited && function(ss, ds) {
          ss.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Id(ss, ss.state, new Set, ds)
        }(this, Bs), null !== Bs && this.nD?.(Bs), Gs.garbageCollectDeletedRefs(), Bs
      }
      decodeResync(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ss, ds)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ss, ds, xs) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Bs = {
          offset: ds.offset
        };
        for (; ds.offset < xs && (ss[ds.offset] !== fs || (Bs.offset = ds.offset + 1, !this.root.refs.has(pj.number(ss, Bs))));) ds.offset++
      }
      getInstanceType(ss, ds, xs) {
        let fs;
        if (213 === ss[ds.offset]) {
          ds.offset++;
          const xs = pj.number(ss, ds);
          fs = this.context.get(xs)
        }
        return fs || xs
      }
      createInstanceOfType(ss) {
        return ss.initializeForDecoder()
      }
      removeChildRefs(ss, ds) {
        const xs = "string" !== typeof ss[Fs],
          fs = ss[Xs];
        ss.forEach(((Gs, Ys) => {
          ds?.push({
            ref: ss,
            refId: fs,
            op: Bs.DELETE,
            field: Ys,
            value: void 0,
            previousValue: Gs
          }), xs && this.root.removeRef(Gs[Xs])
        }))
      }
    }
    const Dx = Hx({
        min: Vx.float64(),
        max: Vx.float64(),
        bits: Vx.uint8(),
        mode: Vx.uint8()
      }, "QuantizedDescriptor"),
      sf = Hx({
        name: Vx.string(),
        type: Vx.string(),
        referencedType: Vx.number(),
        childPrimitive: Vx.string(),
        quantized: Vx.ref(Dx).optional()
      }, "ReflectionField"),
      jf = Hx({
        id: Vx.number(),
        extendsId: Vx.number(),
        fields: Vx.array(sf)
      }, "ReflectionType"),
      df = Hx({
        types: Vx.array(jf),
        rootType: Vx.number()
      }, "Reflection");

    function xf(ss) {
      const ds = ss.root,
        xs = ds.callbacks,
        fs = new WeakMap;
      let Gs;

      function Ys(ss, xs) {
        let Es = xs.instance?.constructor[Symbol.metadata] || ss,
          qs = xs.instance && "function" === typeof xs.instance.forEach || ss && !Ux.is(ss);
        if (Es && !qs) {
          const ss = function(ss, Bs, Ys, rs) {
            return rs && void 0 !== xs.instance[Bs] && !fs.has(Gs) && Ys(xs.instance[Bs], void 0), ds.addCallback(ss[Xs], Bs, Ys)
          };
          return new Proxy({
            listen: function(ds, Bs) {
              let Ys = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (xs.instance) return ss(xs.instance, ds, Bs, Ys);
              {
                let Xs = () => {};
                return xs.onInstanceAvailable(((xs, rs) => {
                  Xs = ss(xs, ds, Bs, Ys && rs && !fs.has(Gs))
                })), () => Xs()
              }
            },
            onChange: function(ss) {
              return ds.addCallback(xs.instance[Xs], Bs.REPLACE, ss)
            },
            bindTo: function(ss, fs) {
              return fs || (fs = Object.keys(Es).map((ss => Es[ss].name))), ds.addCallback(xs.instance[Xs], Bs.REPLACE, (() => {
                fs.forEach((ds => ss[ds] = xs.instance[ds]))
              }))
            }
          }, {
            get(ss, ds) {
              const fs = Es[Es[ds]];
              if (fs) {
                const ss = xs.instance?.[ds],
                  Bs = fs => {
                    const Bs = rs(xs.instance).listen(ds, ((ss, ds) => {
                      fs(ss, !1), Bs?.()
                    }), !1);
                    void 0 !== ss?.[Xs] && fs(ss, !0)
                  };
                return Ys(fs.type, {
                  instance: void 0 !== ss?.[Xs] && ss,
                  parentInstance: xs.instance,
                  onInstanceAvailable: Bs
                })
              }
              return ss[ds]
            },
            has: (ss, ds) => void 0 !== Es[ds],
            set(ss, ds, xs) {
              throw new Error("not allowed")
            },
            deleteProperty(ss, ds) {
              throw new Error("not allowed")
            }
          })
        } {
          const ss = function(ss, xs, Ys) {
              return Ys && ss.forEach(((ss, ds) => xs(ss, ds))), ds.addCallback(ss[Xs], Bs.ADD, ((ss, ds) => {
                fs.set(xs, !0), Gs = xs, xs(ss, ds), fs.delete(xs), Gs = void 0
              }))
            },
            Ys = function(ss, xs) {
              return ds.addCallback(ss[Xs], Bs.DELETE, xs)
            },
            rs = function(ss, xs) {
              return ds.addCallback(ss[Xs], Bs.REPLACE, xs)
            };
          return new Proxy({
            pH: function(ds) {
              let Bs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (xs.instance) return ss(xs.instance, ds, Bs && !fs.has(Gs));
              if (xs.onInstanceAvailable) {
                let Ys = () => {};
                return xs.onInstanceAvailable(((xs, Xs) => {
                  Ys = ss(xs, ds, Bs && Xs && !fs.has(Gs))
                })), () => Ys()
              }
            },
            rD: function(ss) {
              if (xs.instance) return Ys(xs.instance, ss);
              if (xs.onInstanceAvailable) {
                let ds = () => {};
                return xs.onInstanceAvailable((xs => {
                  ds = Ys(xs, ss)
                })), () => ds()
              }
            },
            onChange: function(ss) {
              if (xs.instance) return rs(xs.instance, ss);
              if (xs.onInstanceAvailable) {
                let ds = () => {};
                return xs.onInstanceAvailable((xs => {
                  ds = rs(xs, ss)
                })), () => ds()
              }
            }
          }, {
            get(ss, ds) {
              if (!ss[ds]) throw new Error(`Can't access '${ds}' through callback proxy. access the instance directly.`);
              return ss[ds]
            },
            has: (ss, ds) => void 0 !== ss[ds],
            set(ss, ds, xs) {
              throw new Error("not allowed")
            },
            deleteProperty(ss, ds) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function rs(ss) {
        return Ys(void 0, {
          instance: ss
        })
      }
      return ss.nD = function(ss) {
        const ds = new Set;
        for (let fs = 0, Gs = ss.length; fs < Gs; fs++) {
          const Gs = ss[fs],
            Ys = Gs.refId,
            rs = Gs.ref,
            Es = xs[Ys];
          if (Es) {
            if ((Gs.op & Bs.DELETE) === Bs.DELETE && Ux.isSchema(Gs.previousValue)) {
              const ss = xs[Gs.previousValue[Xs]]?.[Bs.DELETE];
              for (let ds = ss?.length - 1; ds >= 0; ds--) ss[ds]()
            }
            if (Ux.isSchema(rs)) {
              if (!ds.has(Ys)) {
                const ss = Es?.[Bs.REPLACE];
                for (let ds = ss?.length - 1; ds >= 0; ds--) ss[ds]()
              }
              if (Es.hasOwnProperty(Gs.field)) {
                const ss = Es[Gs.field];
                for (let ds = ss?.length - 1; ds >= 0; ds--) ss[ds](Gs.value, Gs.previousValue)
              }
            } else {
              if ((Gs.op & Bs.DELETE) === Bs.DELETE) {
                if (void 0 !== Gs.previousValue) {
                  const ss = Es[Bs.DELETE];
                  for (let ds = ss?.length - 1; ds >= 0; ds--) ss[ds](Gs.previousValue, Gs.dynamicIndex ?? Gs.field)
                }
                if ((Gs.op & Bs.ADD) === Bs.ADD) {
                  const ss = Es[Bs.ADD];
                  for (let ds = ss?.length - 1; ds >= 0; ds--) ss[ds](Gs.value, Gs.dynamicIndex ?? Gs.field)
                }
              } else if ((Gs.op & Bs.ADD) === Bs.ADD && Gs.previousValue !== Gs.value) {
                const ss = Es[Bs.ADD];
                for (let ds = ss?.length - 1; ds >= 0; ds--) ss[ds](Gs.value, Gs.dynamicIndex ?? Gs.field)
              }
              if (Gs.value !== Gs.previousValue && (void 0 !== Gs.value || void 0 !== Gs.previousValue)) {
                const ss = Es[Bs.REPLACE];
                for (let ds = ss?.length - 1; ds >= 0; ds--) ss[ds](Gs.value, Gs.dynamicIndex ?? Gs.field)
              }
            }
            ds.add(Ys)
          }
        }
      }, rs
    }

    function ff(ss, ds) {
      ss.nD = ds
    }
    df.encode = function(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const xs = ss.context,
        fs = new df,
        Bs = new Px(fs),
        Gs = xs.schemas.get(ss.state.constructor);
      Gs > 0 && (fs.rootType = Gs);
      const Ys = new Set,
        Xs = {},
        rs = ss => {
          if (void 0 === ss.extendsId || Ys.has(ss.extendsId)) {
            Ys.add(ss.id), fs.types.push(ss);
            const ds = Xs[ss.id];
            void 0 !== ds && (delete Xs[ss.id], ds.forEach((ss => rs(ss))))
          } else void 0 === Xs[ss.extendsId] && (Xs[ss.extendsId] = []), Xs[ss.extendsId].push(ss)
        };
      xs.schemas.forEach(((ss, ds) => {
        const fs = new jf;
        fs.id = Number(ss);
        const Bs = Object.getPrototypeOf(ds);
        Bs !== Ux && (fs.extendsId = xs.schemas.get(Bs));
        const Gs = ds[Symbol.metadata];
        if (Gs !== Bs[Symbol.metadata]) {
          const ss = Gs[Ws] ?? -1;
          for (let ds = 0; ds <= ss; ds++) {
            const ss = Gs[ds];
            if (void 0 === ss) continue;
            const Bs = ss.name;
            if (!Object.prototype.hasOwnProperty.call(Gs, Bs)) continue;
            const Ys = new sf;
            let Xs;
            if (Ys.name = Bs, "string" === typeof ss.type) Xs = ss.type;
            else if (Aj(ss.type)) {
              const ds = ss.type.quantized;
              Xs = "quantized";
              const xs = new Dx;
              xs.min = ds.min, xs.max = ds.max, xs.bits = ds.bits, xs.mode = ds.wrap ? 1 : 0, Ys.quantized = xs
            } else {
              let ds;
              Ux.is(ss.type) ? (Xs = "ref", ds = ss.type) : (Xs = Object.keys(ss.type)[0], "string" === typeof ss.type[Xs] ? Ys.childPrimitive = ss.type[Xs] : ds = ss.type[Xs]), Ys.referencedType = ds ? xs.getTypeId(ds) : -1
            }
            Ys.type = Xs, fs.fields.push(Ys)
          }
        }
        rs(fs)
      }));
      for (const Es in Xs) Xs[Es].forEach((ss => fs.types.push(ss)));
      return Bs.encodeAll(ds).slice(0, ds.offset)
    }, df.decode = function(ss, ds) {
      const xs = new df;
      new hx(xs).decode(ss, ds);
      const fs = new oj;
      xs.types.forEach((ss => {
        const ds = fs.get(ss.extendsId) ?? Ux,
          xs = class extends ds {};
        oj.register(xs), fs.add(xs, ss.id)
      }), {});
      xs.types.forEach((ss => {
        const ds = fs.get(ss.id),
          Bs = Mj.initialize(ds),
          Gs = [];
        let Ys = ss;
        do {
          Gs.push(Ys), Ys = xs.types.find((ss => ss.id === Ys.extendsId))
        } while (Ys);
        let Xs = 0;
        Gs.reverse().forEach((ss => {
          ((ss, ds, xs) => {
            ds.fields.forEach(((ds, Bs) => {
              const Gs = xs + Bs;
              if (void 0 !== ds.quantized) {
                const xs = ds.quantized;
                Mj.addField(ss, Gs, ds.name, {
                  quantized: Cj({
                    min: xs.min,
                    max: xs.max,
                    bits: xs.bits,
                    mode: 1 === xs.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== ds.referencedType) {
                const xs = ds.type,
                  Bs = fs.get(ds.referencedType) ?? ds.childPrimitive;
                "ref" === xs ? Mj.addField(ss, Gs, ds.name, Bs) : Mj.addField(ss, Gs, ds.name, {
                  [xs]: Bs
                })
              } else Mj.addField(ss, Gs, ds.name, ds.type)
            }))
          })(Bs, ss, Xs), Xs += ss.fields.length
        }))
      }));
      const Bs = new(fs.get(xs.rootType || 0));
      return new hx(Bs, fs)
    }, df.makeEncodable = function(ss) {
      const ds = ss[Symbol.metadata];
      if (!ds) return ss;
      const xs = ds[Ws];
      if (void 0 === xs) return ss;
      for (let fs = 0; fs <= xs; fs++) {
        const xs = ds[fs];
        xs && Mj.defineField(ss, ds, fs, xs.name, xs.type)
      }
      return Object.prototype.hasOwnProperty.call(ss, Ss) && delete ss[Ss], ss
    };
    class Jf {
      OE;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ss) {
        this.OE = ss, this.OE.nD = this.nD.bind(this)
      }
      get callbacks() {
        return this.OE.root.callbacks
      }
      get state() {
        return this.OE.state
      }
      addCallback(ss, ds, xs) {
        return this.OE.root.addCallback(ss, ds, xs)
      }
      addCallbackOrWaitCollectionAvailable(ss, ds, xs, fs) {
        let Gs = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ys = () => {};
        const rs = () => Ys(),
          Es = ss[ds];
        if (Es && void 0 !== Es[Xs]) return Gs = Gs && !1 === this.isTriggering, xs === Bs.ADD && Gs && Es.forEach(((ss, ds) => {
          fs(ss, ds)
        })), this.addCallback(Es[Xs], xs, fs);
        {
          let Bs;
          return Bs = this.addCallback(ss[Xs], ds, ((ss, ds) => {
            null !== ss && void 0 !== ss && (Bs(), Ys = this.addCallback(ss[Xs], xs, fs))
          })), Ys = Bs, rs
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ss, ds, xs) {
        let fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        fs = fs && !1 === this.isTriggering;
        const Bs = ss[ds];
        return fs && null !== Bs && void 0 !== Bs && xs(Bs, void 0), this.addCallback(ss[Xs], ds, xs)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ss = arguments.length <= 0 ? void 0 : arguments[0],
            ds = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ss[Xs], Bs.REPLACE, ds)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Bs.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Bs.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      pH() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Bs.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Bs.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      rD() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Bs.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Bs.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ss, ds, xs) {
        let fs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Gs = ss.constructor[Symbol.metadata];
        xs || (xs = Object.keys(Gs).filter((ss => !isNaN(Number(ss)))).map((ss => Gs[ss].name)));
        const Ys = () => {
          for (const fs of xs) {
            const xs = ss[fs];
            void 0 !== xs && (ds[fs] = xs)
          }
        };
        return fs && Ys(), this.addCallback(ss[Xs], Bs.REPLACE, Ys)
      }
      nD(ss) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let ds = 0, xs = ss.length; ds < xs; ds++) {
          const xs = ss[ds],
            fs = xs.refId,
            Gs = xs.ref,
            Ys = this.callbacks[fs];
          if (Ys) {
            if ((xs.op & Bs.DELETE) === Bs.DELETE && Ux.isSchema(xs.previousValue)) {
              const ss = xs.previousValue[Xs],
                ds = this.callbacks[ss]?.[Bs.DELETE];
              if (ds)
                for (let xs = ds.length - 1; xs >= 0; xs--) try {
                  ds[xs]()
                } catch (Xf) {
                  console.error(Xf)
                }
            }
            if (Ux.isSchema(Gs)) {
              if (!this.uniqueRefIds.has(fs)) {
                const ss = Ys[Bs.REPLACE];
                if (ss)
                  for (let ds = ss.length - 1; ds >= 0; ds--) try {
                    ss[ds]()
                  } catch (Xf) {
                    console.error(Xf)
                  }
              }
              const ss = Ys[xs.field];
              if (ss)
                for (let ds = ss.length - 1; ds >= 0; ds--) try {
                  ss[ds](xs.value, xs.previousValue)
                } catch (Xf) {
                  console.error(Xf)
                }
            } else {
              const ss = xs.dynamicIndex ?? xs.field;
              if ((xs.op & Bs.DELETE) === Bs.DELETE) {
                if (void 0 !== xs.previousValue) {
                  const ds = Ys[Bs.DELETE];
                  if (ds)
                    for (let fs = ds.length - 1; fs >= 0; fs--) try {
                      ds[fs](xs.previousValue, ss)
                    } catch (Xf) {
                      console.error(Xf)
                    }
                }
                if ((xs.op & Bs.ADD) === Bs.ADD) {
                  const ds = Ys[Bs.ADD];
                  if (ds)
                    for (let fs = ds.length - 1; fs >= 0; fs--) try {
                      ds[fs](xs.value, ss)
                    } catch (Xf) {
                      console.error(Xf)
                    }
                }
              } else if ((xs.op & Bs.ADD) === Bs.ADD && xs.previousValue !== xs.value) {
                const ds = Ys[Bs.ADD];
                if (ds)
                  for (let fs = ds.length - 1; fs >= 0; fs--) try {
                    ds[fs](xs.value, ss)
                  } catch (Xf) {
                    console.error(Xf)
                  }
              }
              if (xs.value !== xs.previousValue) {
                const ds = Ys[Bs.REPLACE];
                if (ds)
                  for (let fs = ds.length - 1; fs >= 0; fs--) try {
                    ds[fs](ss, xs.value)
                  } catch (Xf) {
                    console.error(Xf)
                  }
              }
            }
            this.uniqueRefIds.add(fs)
          }
        }
        this.isTriggering = !1
      }
    }
    const Bf = {
      get(ss) {
        if (ss instanceof hx) return new Jf(ss);
        if ("OE" in ss.lF) return new Jf(ss.lF.OE);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ss) {
        if (ss instanceof hx) return xf(ss);
        if ("OE" in ss.lF) return xf(ss.lF.OE);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ss, ds) => ff(ss, ds)
    };
    class Gf {
      _free = [];
      _factory;
      _maxSize;
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ss, this._maxSize = ds.maxSize ?? 1 / 0;
        const xs = ds.preallocate ?? 0;
        for (let fs = 0; fs < xs; fs++) this._free.push(ss())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ss) {
        Ux.reset(ss), this._free.length < this._maxSize && this._free.push(ss)
      }
      get size() {
        return this._free.length
      }
    }

    function Yf(ss) {
      return new Gf((() => new ss), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    ej("map", {
      constructor: Yx
    }), ej("array", {
      constructor: Bx
    }), ej("set", {
      constructor: rx
    }), ej("collection", {
      constructor: Xx
    })
  },
  11205: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      __addDisposableResource: () => As,
      __assign: () => Gs,
      __asyncDelegator: () => bs,
      __asyncGenerator: () => Ss,
      __asyncValues: () => Ws,
      __await: () => Rs,
      __awaiter: () => Ls,
      __classPrivateFieldGet: () => ys,
      __classPrivateFieldIn: () => Cs,
      __classPrivateFieldSet: () => Zs,
      __createBinding: () => Fs,
      __decorate: () => Xs,
      __disposeResources: () => as,
      __esDecorate: () => Es,
      __exportStar: () => is,
      __extends: () => Bs,
      __generator: () => Vs,
      __importDefault: () => Ts,
      __importStar: () => Us,
      __makeTemplateObject: () => cs,
      __metadata: () => ws,
      __param: () => rs,
      __propKey: () => Ns,
      __read: () => ps,
      __rest: () => Ys,
      __rewriteRelativeImportExtension: () => ls,
      __runInitializers: () => qs,
      __setFunctionName: () => Ks,
      __spread: () => us,
      __spreadArray: () => es,
      __spreadArrays: () => gs,
      __values: () => Os,
      default: () => os
    });
    var fs = function(ss, ds) {
      return fs = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ss, ds) {
        ss.__proto__ = ds
      } || function(ss, ds) {
        for (var xs in ds) Object.prototype.hasOwnProperty.call(ds, xs) && (ss[xs] = ds[xs])
      }, fs(ss, ds)
    };

    function Bs(ss, ds) {
      if ("function" !== typeof ds && null !== ds) throw new TypeError("Class extends value " + String(ds) + " is not a constructor or null");

      function xs() {
        this.constructor = ss
      }
      fs(ss, ds), ss.prototype = null === ds ? Object.create(ds) : (xs.prototype = ds.prototype, new xs)
    }
    var Gs = function() {
      return Gs = Object.assign || function(ss) {
        for (var ds, xs = 1, fs = arguments.length; xs < fs; xs++)
          for (var Bs in ds = arguments[xs]) Object.prototype.hasOwnProperty.call(ds, Bs) && (ss[Bs] = ds[Bs]);
        return ss
      }, Gs.apply(this, arguments)
    };

    function Ys(ss, ds) {
      var xs = {};
      for (var fs in ss) Object.prototype.hasOwnProperty.call(ss, fs) && ds.indexOf(fs) < 0 && (xs[fs] = ss[fs]);
      if (null != ss && "function" === typeof Object.getOwnPropertySymbols) {
        var Bs = 0;
        for (fs = Object.getOwnPropertySymbols(ss); Bs < fs.length; Bs++) ds.indexOf(fs[Bs]) < 0 && Object.prototype.propertyIsEnumerable.call(ss, fs[Bs]) && (xs[fs[Bs]] = ss[fs[Bs]])
      }
      return xs
    }

    function Xs(ss, ds, xs, fs) {
      var Bs, Gs = arguments.length,
        Ys = Gs < 3 ? ds : null === fs ? fs = Object.getOwnPropertyDescriptor(ds, xs) : fs;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Ys = Reflect.decorate(ss, ds, xs, fs);
      else
        for (var Xs = ss.length - 1; Xs >= 0; Xs--)(Bs = ss[Xs]) && (Ys = (Gs < 3 ? Bs(Ys) : Gs > 3 ? Bs(ds, xs, Ys) : Bs(ds, xs)) || Ys);
      return Gs > 3 && Ys && Object.defineProperty(ds, xs, Ys), Ys
    }

    function rs(ss, ds) {
      return function(xs, fs) {
        ds(xs, fs, ss)
      }
    }

    function Es(ss, ds, xs, fs, Bs, Gs) {
      function Ys(ss) {
        if (void 0 !== ss && "function" !== typeof ss) throw new TypeError("Function expected");
        return ss
      }
      for (var Xs, rs = fs.kind, Es = "getter" === rs ? "get" : "setter" === rs ? "set" : "value", qs = !ds && ss ? fs.static ? ss : ss.prototype : null, Ns = ds || (qs ? Object.getOwnPropertyDescriptor(qs, fs.name) : {}), Ks = !1, ws = xs.length - 1; ws >= 0; ws--) {
        var Ls = {};
        for (var Vs in fs) Ls[Vs] = "access" === Vs ? {} : fs[Vs];
        for (var Vs in fs.access) Ls.access[Vs] = fs.access[Vs];
        Ls.addInitializer = function(ss) {
          if (Ks) throw new TypeError("Cannot add initializers after decoration has completed");
          Gs.push(Ys(ss || null))
        };
        var Fs = (0, xs[ws])("accessor" === rs ? {
          get: Ns.get,
          set: Ns.set
        } : Ns[Es], Ls);
        if ("accessor" === rs) {
          if (void 0 === Fs) continue;
          if (null === Fs || "object" !== typeof Fs) throw new TypeError("Object expected");
          (Xs = Ys(Fs.get)) && (Ns.get = Xs), (Xs = Ys(Fs.set)) && (Ns.set = Xs), (Xs = Ys(Fs.init)) && Bs.unshift(Xs)
        } else(Xs = Ys(Fs)) && ("field" === rs ? Bs.unshift(Xs) : Ns[Es] = Xs)
      }
      qs && Object.defineProperty(qs, fs.name, Ns), Ks = !0
    }

    function qs(ss, ds, xs) {
      for (var fs = arguments.length > 2, Bs = 0; Bs < ds.length; Bs++) xs = fs ? ds[Bs].call(ss, xs) : ds[Bs].call(ss);
      return fs ? xs : void 0
    }

    function Ns(ss) {
      return "symbol" === typeof ss ? ss : "".concat(ss)
    }

    function Ks(ss, ds, xs) {
      return "symbol" === typeof ds && (ds = ds.description ? "[".concat(ds.description, "]") : ""), Object.defineProperty(ss, "name", {
        configurable: !0,
        value: xs ? "".concat(xs, " ", ds) : ds
      })
    }

    function ws(ss, ds) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ss, ds)
    }

    function Ls(ss, ds, xs, fs) {
      return new(xs || (xs = Promise))((function(Bs, Gs) {
        function Ys(ss) {
          try {
            rs(fs.next(ss))
          } catch (ds) {
            Gs(ds)
          }
        }

        function Xs(ss) {
          try {
            rs(fs.throw(ss))
          } catch (ds) {
            Gs(ds)
          }
        }

        function rs(ss) {
          var ds;
          ss.done ? Bs(ss.value) : (ds = ss.value, ds instanceof xs ? ds : new xs((function(ss) {
            ss(ds)
          }))).then(Ys, Xs)
        }
        rs((fs = fs.apply(ss, ds || [])).next())
      }))
    }

    function Vs(ss, ds) {
      var xs, fs, Bs, Gs = {
          label: 0,
          sent: function() {
            if (1 & Bs[0]) throw Bs[1];
            return Bs[1]
          },
          trys: [],
          ops: []
        },
        Ys = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Ys.next = Xs(0), Ys.throw = Xs(1), Ys.return = Xs(2), "function" === typeof Symbol && (Ys[Symbol.iterator] = function() {
        return this
      }), Ys;

      function Xs(Xs) {
        return function(rs) {
          return function(Xs) {
            if (xs) throw new TypeError("Generator is already executing.");
            for (; Ys && (Ys = 0, Xs[0] && (Gs = 0)), Gs;) try {
              if (xs = 1, fs && (Bs = 2 & Xs[0] ? fs.return : Xs[0] ? fs.throw || ((Bs = fs.return) && Bs.call(fs), 0) : fs.next) && !(Bs = Bs.call(fs, Xs[1])).done) return Bs;
              switch (fs = 0, Bs && (Xs = [2 & Xs[0], Bs.value]), Xs[0]) {
                case 0:
                case 1:
                  Bs = Xs;
                  break;
                case 4:
                  return Gs.label++, {
                    value: Xs[1],
                    done: !1
                  };
                case 5:
                  Gs.label++, fs = Xs[1], Xs = [0];
                  continue;
                case 7:
                  Xs = Gs.ops.pop(), Gs.trys.pop();
                  continue;
                default:
                  if (!(Bs = (Bs = Gs.trys).length > 0 && Bs[Bs.length - 1]) && (6 === Xs[0] || 2 === Xs[0])) {
                    Gs = 0;
                    continue
                  }
                  if (3 === Xs[0] && (!Bs || Xs[1] > Bs[0] && Xs[1] < Bs[3])) {
                    Gs.label = Xs[1];
                    break
                  }
                  if (6 === Xs[0] && Gs.label < Bs[1]) {
                    Gs.label = Bs[1], Bs = Xs;
                    break
                  }
                  if (Bs && Gs.label < Bs[2]) {
                    Gs.label = Bs[2], Gs.ops.push(Xs);
                    break
                  }
                  Bs[2] && Gs.ops.pop(), Gs.trys.pop();
                  continue
              }
              Xs = ds.call(ss, Gs)
            } catch (rs) {
              Xs = [6, rs], fs = 0
            } finally {
              xs = Bs = 0
            }
            if (5 & Xs[0]) throw Xs[1];
            return {
              value: Xs[0] ? Xs[1] : void 0,
              done: !0
            }
          }([Xs, rs])
        }
      }
    }
    var Fs = Object.create ? function(ss, ds, xs, fs) {
      void 0 === fs && (fs = xs);
      var Bs = Object.getOwnPropertyDescriptor(ds, xs);
      Bs && !("get" in Bs ? !ds.__esModule : Bs.writable || Bs.configurable) || (Bs = {
        enumerable: !0,
        get: function() {
          return ds[xs]
        }
      }), Object.defineProperty(ss, fs, Bs)
    } : function(ss, ds, xs, fs) {
      void 0 === fs && (fs = xs), ss[fs] = ds[xs]
    };

    function is(ss, ds) {
      for (var xs in ss) "default" === xs || Object.prototype.hasOwnProperty.call(ds, xs) || Fs(ds, ss, xs)
    }

    function Os(ss) {
      var ds = "function" === typeof Symbol && Symbol.iterator,
        xs = ds && ss[ds],
        fs = 0;
      if (xs) return xs.call(ss);
      if (ss && "number" === typeof ss.length) return {
        next: function() {
          return ss && fs >= ss.length && (ss = void 0), {
            value: ss && ss[fs++],
            done: !ss
          }
        }
      };
      throw new TypeError(ds ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function ps(ss, ds) {
      var xs = "function" === typeof Symbol && ss[Symbol.iterator];
      if (!xs) return ss;
      var fs, Bs, Gs = xs.call(ss),
        Ys = [];
      try {
        for (;
          (void 0 === ds || ds-- > 0) && !(fs = Gs.next()).done;) Ys.push(fs.value)
      } catch (Xs) {
        Bs = {
          error: Xs
        }
      } finally {
        try {
          fs && !fs.done && (xs = Gs.return) && xs.call(Gs)
        } finally {
          if (Bs) throw Bs.error
        }
      }
      return Ys
    }

    function us() {
      for (var ss = [], ds = 0; ds < arguments.length; ds++) ss = ss.concat(ps(arguments[ds]));
      return ss
    }

    function gs() {
      for (var ss = 0, ds = 0, xs = arguments.length; ds < xs; ds++) ss += arguments[ds].length;
      var fs = Array(ss),
        Bs = 0;
      for (ds = 0; ds < xs; ds++)
        for (var Gs = arguments[ds], Ys = 0, Xs = Gs.length; Ys < Xs; Ys++, Bs++) fs[Bs] = Gs[Ys];
      return fs
    }

    function es(ss, ds, xs) {
      if (xs || 2 === arguments.length)
        for (var fs, Bs = 0, Gs = ds.length; Bs < Gs; Bs++) !fs && Bs in ds || (fs || (fs = Array.prototype.slice.call(ds, 0, Bs)), fs[Bs] = ds[Bs]);
      return ss.concat(fs || Array.prototype.slice.call(ds))
    }

    function Rs(ss) {
      return this instanceof Rs ? (this.v = ss, this) : new Rs(ss)
    }

    function Ss(ss, ds, xs) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var fs, Bs = xs.apply(ss, ds || []),
        Gs = [];
      return fs = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Ys("next"), Ys("throw"), Ys("return", (function(ss) {
        return function(ds) {
          return Promise.resolve(ds).then(ss, Es)
        }
      })), fs[Symbol.asyncIterator] = function() {
        return this
      }, fs;

      function Ys(ss, ds) {
        Bs[ss] && (fs[ss] = function(ds) {
          return new Promise((function(xs, fs) {
            Gs.push([ss, ds, xs, fs]) > 1 || Xs(ss, ds)
          }))
        }, ds && (fs[ss] = ds(fs[ss])))
      }

      function Xs(ss, ds) {
        try {
          (xs = Bs[ss](ds)).value instanceof Rs ? Promise.resolve(xs.value.v).then(rs, Es) : qs(Gs[0][2], xs)
        } catch (fs) {
          qs(Gs[0][3], fs)
        }
        var xs
      }

      function rs(ss) {
        Xs("next", ss)
      }

      function Es(ss) {
        Xs("throw", ss)
      }

      function qs(ss, ds) {
        ss(ds), Gs.shift(), Gs.length && Xs(Gs[0][0], Gs[0][1])
      }
    }

    function bs(ss) {
      var ds, xs;
      return ds = {}, fs("next"), fs("throw", (function(ss) {
        throw ss
      })), fs("return"), ds[Symbol.iterator] = function() {
        return this
      }, ds;

      function fs(fs, Bs) {
        ds[fs] = ss[fs] ? function(ds) {
          return (xs = !xs) ? {
            value: Rs(ss[fs](ds)),
            done: !1
          } : Bs ? Bs(ds) : ds
        } : Bs
      }
    }

    function Ws(ss) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var ds, xs = ss[Symbol.asyncIterator];
      return xs ? xs.call(ss) : (ss = Os(ss), ds = {}, fs("next"), fs("throw"), fs("return"), ds[Symbol.asyncIterator] = function() {
        return this
      }, ds);

      function fs(xs) {
        ds[xs] = ss[xs] && function(ds) {
          return new Promise((function(fs, Bs) {
            (function(ss, ds, xs, fs) {
              Promise.resolve(fs).then((function(ds) {
                ss({
                  value: ds,
                  done: xs
                })
              }), ds)
            })(fs, Bs, (ds = ss[xs](ds)).done, ds.value)
          }))
        }
      }
    }

    function cs(ss, ds) {
      return Object.defineProperty ? Object.defineProperty(ss, "raw", {
        value: ds
      }) : ss.raw = ds, ss
    }
    var Hs = Object.create ? function(ss, ds) {
        Object.defineProperty(ss, "default", {
          enumerable: !0,
          value: ds
        })
      } : function(ss, ds) {
        ss.default = ds
      },
      vs = function(ss) {
        return vs = Object.getOwnPropertyNames || function(ss) {
          var ds = [];
          for (var xs in ss) Object.prototype.hasOwnProperty.call(ss, xs) && (ds[ds.length] = xs);
          return ds
        }, vs(ss)
      };

    function Us(ss) {
      if (ss && ss.__esModule) return ss;
      var ds = {};
      if (null != ss)
        for (var xs = vs(ss), fs = 0; fs < xs.length; fs++) "default" !== xs[fs] && Fs(ds, ss, xs[fs]);
      return Hs(ds, ss), ds
    }

    function Ts(ss) {
      return ss && ss.__esModule ? ss : {
        default: ss
      }
    }

    function ys(ss, ds, xs, fs) {
      if ("a" === xs && !fs) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof ds ? ss !== ds || !fs : !ds.has(ss)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === xs ? fs : "a" === xs ? fs.call(ss) : fs ? fs.value : ds.get(ss)
    }

    function Zs(ss, ds, xs, fs, Bs) {
      if ("m" === fs) throw new TypeError("Private method is not writable");
      if ("a" === fs && !Bs) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof ds ? ss !== ds || !Bs : !ds.has(ss)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === fs ? Bs.call(ss, xs) : Bs ? Bs.value = xs : ds.set(ss, xs), xs
    }

    function Cs(ss, ds) {
      if (null === ds || "object" !== typeof ds && "function" !== typeof ds) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ss ? ds === ss : ss.has(ds)
    }

    function As(ss, ds, xs) {
      if (null !== ds && void 0 !== ds) {
        if ("object" !== typeof ds && "function" !== typeof ds) throw new TypeError("Object expected.");
        var fs, Bs;
        if (xs) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          fs = ds[Symbol.asyncDispose]
        }
        if (void 0 === fs) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          fs = ds[Symbol.dispose], xs && (Bs = fs)
        }
        if ("function" !== typeof fs) throw new TypeError("Object not disposable.");
        Bs && (fs = function() {
          try {
            Bs.call(this)
          } catch (ss) {
            return Promise.reject(ss)
          }
        }), ss.stack.push({
          value: ds,
          dispose: fs,
          async: xs
        })
      } else xs && ss.stack.push({
        async: !0
      });
      return ds
    }
    var zs = "function" === typeof SuppressedError ? SuppressedError : function(ss, ds, xs) {
      var fs = new Error(xs);
      return fs.name = "SuppressedError", fs.error = ss, fs.suppressed = ds, fs
    };

    function as(ss) {
      function ds(ds) {
        ss.error = ss.hasError ? new zs(ds, ss.error, "An error was suppressed during disposal.") : ds, ss.hasError = !0
      }
      var xs, fs = 0;
      return function Bs() {
        for (; xs = ss.stack.pop();) try {
          if (!xs.async && 1 === fs) return fs = 0, ss.stack.push(xs), Promise.resolve().then(Bs);
          if (xs.dispose) {
            var Gs = xs.dispose.call(xs.value);
            if (xs.async) return fs |= 2, Promise.resolve(Gs).then(Bs, (function(ss) {
              return ds(ss), Bs()
            }))
          } else fs |= 1
        } catch (Ys) {
          ds(Ys)
        }
        if (1 === fs) return ss.hasError ? Promise.reject(ss.error) : Promise.resolve();
        if (ss.hasError) throw ss.error
      }()
    }

    function ls(ss, ds) {
      return "string" === typeof ss && /^\.\.?\//.test(ss) ? ss.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ss, xs, fs, Bs, Gs) {
        return xs ? ds ? ".jsx" : ".js" : !fs || Bs && Gs ? fs + Bs + "." + Gs.toLowerCase() + "js" : ss
      })) : ss
    }
    const os = {
      __extends: Bs,
      __assign: Gs,
      __rest: Ys,
      __decorate: Xs,
      __param: rs,
      __esDecorate: Es,
      __runInitializers: qs,
      __propKey: Ns,
      __setFunctionName: Ks,
      __metadata: ws,
      __awaiter: Ls,
      __generator: Vs,
      __createBinding: Fs,
      __exportStar: is,
      __values: Os,
      __read: ps,
      __spread: us,
      __spreadArrays: gs,
      __spreadArray: es,
      __await: Rs,
      __asyncGenerator: Ss,
      __asyncDelegator: bs,
      __asyncValues: Ws,
      __makeTemplateObject: cs,
      __importStar: Us,
      __importDefault: Ts,
      __classPrivateFieldGet: ys,
      __classPrivateFieldSet: Zs,
      __classPrivateFieldIn: Cs,
      __addDisposableResource: As,
      __disposeResources: as,
      __rewriteRelativeImportExtension: ls
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);