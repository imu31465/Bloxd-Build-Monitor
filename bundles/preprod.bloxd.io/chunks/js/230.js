export const id = 230;
export const ids = [230];
export const modules = {
  11819: (rr, Wr) => {
    Wr.discordURLBuilder = function(rr) {
      var Wr;
      const or = (null === (Wr = null === window || void 0 === window ? void 0 : window.location) || void 0 === Wr ? void 0 : Wr.hostname) || "localhost",
        mr = rr.hostname.split("."),
        xr = !rr.hostname.includes("trycloudflare.com") && !rr.hostname.includes("discordsays.com") && mr.length > 2 ? `/${mr[0]}` : "";
      return rr.pathname.startsWith("/.proxy") ? `${rr.protocol}//${or}${xr}${rr.pathname}${rr.search}` : `${rr.protocol}//${or}/.proxy/colyseus${xr}${rr.pathname}${rr.search}`
    }
  },
  11812: (rr, Wr, or) => {
    var mr, xr, Vr, Zr, dr = or(11717),
      Rr = or(11815),
      gr = or(11775);
    mr = new WeakMap, xr = new WeakMap, Vr = new WeakMap, Zr = new WeakMap, Wr.Auth = class {
      constructor(rr) {
        this.http = rr, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, mr.set(this, !1), xr.set(this, void 0), Vr.set(this, void 0), Zr.set(this, gr.createNanoEvents()), Rr.getItem(this.settings.key, (rr => this.token = rr))
      }
      set token(rr) {
        this.http.authToken = rr
      }
      get token() {
        return this.http.authToken
      }
      onChange(rr) {
        const Wr = dr.__classPrivateFieldGet(this, Zr, "f").on("change", rr);
        return dr.__classPrivateFieldGet(this, mr, "f") || dr.__classPrivateFieldSet(this, xr, new Promise(((rr, Wr) => {
          this.getUserData().then((rr => {
            this.emitChange(Object.assign(Object.assign({}, rr), {
              token: this.token
            }))
          })).catch((rr => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            rr()
          }))
        })), "f"), dr.__classPrivateFieldSet(this, mr, !0, "f"), Wr
      }
      getUserData() {
        return dr.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(rr, Wr, or) {
        return dr.__awaiter(this, void 0, void 0, (function*() {
          const mr = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: rr,
              password: Wr,
              options: or
            }
          })).data;
          return this.emitChange(mr), mr
        }))
      }
      signInWithEmailAndPassword(rr, Wr) {
        return dr.__awaiter(this, void 0, void 0, (function*() {
          const or = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: rr,
              password: Wr
            }
          })).data;
          return this.emitChange(or), or
        }))
      }
      signInAnonymously(rr) {
        return dr.__awaiter(this, void 0, void 0, (function*() {
          const Wr = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: rr
            }
          })).data;
          return this.emitChange(Wr), Wr
        }))
      }
      sendPasswordResetEmail(rr) {
        return dr.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: rr
            }
          })).data
        }))
      }
      signInWithProvider(rr) {
        return dr.__awaiter(this, arguments, void 0, (function*(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((or, mr) => {
            const xr = Wr.width || 480,
              Zr = Wr.height || 768,
              Rr = this.token ? `?token=${this.token}` : "",
              gr = `Login with ${rr[0].toUpperCase()+rr.substring(1)}`,
              Xr = this.http.client.getHttpEndpoint(`${Wr.prefix||`${this.settings.path}/provider`}/${rr}${Rr}`),
              nr = screen.width / 2 - xr / 2,
              Sr = screen.height / 2 - Zr / 2;
            dr.__classPrivateFieldSet(this, Vr, window.open(Xr, gr, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + xr + ", height=" + Zr + ", top=" + Sr + ", left=" + nr), "f");
            const Er = rr => {
                void 0 === rr.data.user && void 0 === rr.data.token || (clearInterval(Br), dr.__classPrivateFieldGet(this, Vr, "f").close(), dr.__classPrivateFieldSet(this, Vr, void 0, "f"), window.removeEventListener("message", Er), void 0 !== rr.data.error ? mr(rr.data.error) : (or(rr.data), this.emitChange(rr.data)))
              },
              Br = setInterval((() => {
                dr.__classPrivateFieldGet(this, Vr, "f") && !dr.__classPrivateFieldGet(this, Vr, "f").closed || (dr.__classPrivateFieldSet(this, Vr, void 0, "f"), mr("uW"), window.removeEventListener("message", Er))
              }), 200);
            window.addEventListener("message", Er)
          }))
        }))
      }
      signOut() {
        return dr.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(rr) {
        void 0 !== rr.token && (this.token = rr.token, null === rr.token ? Rr.removeItem(this.settings.key) : Rr.setItem(this.settings.key, rr.token)), dr.__classPrivateFieldGet(this, Zr, "f").emit("change", rr)
      }
    }
  },
  11712: (rr, Wr, or) => {
    var mr, xr = or(11717),
      Vr = or(11720),
      Zr = or(11728),
      dr = or(11803),
      Rr = or(11812),
      gr = or(11819);
    class Xr extends Error {
      constructor(rr, Wr) {
        super(rr), this.code = Wr, this.name = "MatchMakeError", Object.setPrototypeOf(this, Xr.prototype)
      }
    }
    const nr = "undefined" !== typeof window && "undefined" !== typeof(null === (mr = null === window || void 0 === window ? void 0 : window.location) || void 0 === mr ? void 0 : mr.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class Sr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nr,
          Wr = arguments.length > 1 ? arguments[1] : void 0;
        var or, mr;
        if ("string" === typeof rr) {
          const Wr = rr.startsWith("/") ? new URL(rr, nr) : new URL(rr),
            or = "https:" === Wr.protocol || "wss:" === Wr.protocol,
            mr = Number(Wr.port || (or ? 443 : 80));
          this.settings = {
            hostname: Wr.hostname,
            pathname: Wr.pathname,
            port: mr,
            secure: or,
            searchParams: Wr.searchParams.toString() || void 0
          }
        } else void 0 === rr.port && (rr.port = rr.secure ? 443 : 80), void 0 === rr.pathname && (rr.pathname = ""), this.settings = rr;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new dr.HTTP(this, (null === Wr || void 0 === Wr ? void 0 : Wr.headers) || {}), this.auth = new Rr.Auth(this.http), this.urlBuilder = null === Wr || void 0 === Wr ? void 0 : Wr.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (mr = null === (or = null === window || void 0 === window ? void 0 : window.location) || void 0 === or ? void 0 : or.hostname) || void 0 === mr ? void 0 : mr.includes("discordsays.com")) && (this.urlBuilder = gr.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(rr) {
        return xr.__awaiter(this, arguments, void 0, (function*(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            or = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", rr, Wr, or)
        }))
      }
      create(rr) {
        return xr.__awaiter(this, arguments, void 0, (function*(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            or = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", rr, Wr, or)
        }))
      }
      join(rr) {
        return xr.__awaiter(this, arguments, void 0, (function*(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            or = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", rr, Wr, or)
        }))
      }
      joinById(rr) {
        return xr.__awaiter(this, arguments, void 0, (function*(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            or = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", rr, Wr, or)
        }))
      }
      reconnect(rr, Wr) {
        return xr.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof rr && "string" === typeof Wr) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [or, mr] = rr.split(":");
          if (!or || !mr) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", or, {
            reconnectionToken: mr
          }, Wr)
        }))
      }
      consumeSeatReservation(rr, Wr, or) {
        return xr.__awaiter(this, void 0, void 0, (function*() {
          const mr = this.createRoom(rr.room.name, Wr);
          mr.roomId = rr.room.roomId, mr.sessionId = rr.sessionId;
          const Zr = {
            sessionId: mr.sessionId
          };
          rr.reconnectionToken && (Zr.reconnectionToken = rr.reconnectionToken);
          const dr = or || mr;
          return mr.connect(this.buildEndpoint(rr.room, Zr, rr.protocol), rr.devMode && (() => xr.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${mr.roomId}'...`);
            let or = 0;
            const Vr = () => xr.__awaiter(this, void 0, void 0, (function*() {
              or++;
              try {
                yield this.consumeSeatReservation(rr, Wr, dr), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${mr.roomId}'`)
              } catch (xr) {
                or < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${or} out of 8)`), setTimeout(Vr, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Vr, 2e3)
          }))), dr, rr, this.http.headers), new Promise(((rr, Wr) => {
            const or = (rr, or) => Wr(new Vr.ServerError(rr, or));
            dr.onError.once(or), dr.onJoin.once((() => {
              dr.onError.remove(or), setTimeout((() => {
                try {
                  const rr = [10, 109, 124, 173, 192, 11, 183, 137, 235, 166, 220, 38, 149, 63, 104, 245, 8, 201, 157, 17];
                  rr && dr.mF(128, new Uint8Array(rr))
                } catch {}
              }), 3e3), rr(dr)
            }))
          }))
        }))
      }
      createMatchMakeRequest(rr, Wr) {
        return xr.__awaiter(this, arguments, void 0, (function*(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            mr = arguments.length > 3 ? arguments[3] : void 0,
            xr = arguments.length > 4 ? arguments[4] : void 0;
          const Vr = (yield this.http.post(`matchmake/${rr}/${Wr}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(or)
          })).data;
          if (Vr.error) throw new Xr(Vr.error, Vr.code);
          return "reconnect" === rr && (Vr.reconnectionToken = or.reconnectionToken), yield this.consumeSeatReservation(Vr, mr, xr)
        }))
      }
      createRoom(rr, Wr) {
        return new Zr.fE(rr, Wr)
      }
      buildEndpoint(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          mr = this.settings.searchParams || "";
        this.http.authToken && (Wr._authToken = this.http.authToken);
        for (const Zr in Wr) Wr.hasOwnProperty(Zr) && (mr += (mr ? "&" : "") + `${Zr}=${Wr[Zr]}`);
        "h3" === or && (or = "http");
        let xr = this.settings.secure ? `${or}s://` : `${or}://`;
        rr.publicAddress ? xr += `${rr.publicAddress}` : xr += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Vr = `${xr}/${rr.processId}/${rr.roomId}?${mr}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Vr)) : Vr
      }
      getHttpEndpoint() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Wr = rr.startsWith("/") ? rr : `/${rr}`;
        let or = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Wr}`;
        return this.settings.searchParams && (or += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(or)) : or
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    Sr.VERSION = "0.16.22", Wr.Client = Sr, Wr.MatchMakeError = Xr
  },
  11732: (rr, Wr, or) => {
    var mr = or(11738),
      xr = or(11753);
    Wr.Connection = class {
      constructor(rr) {
        if (this.events = {}, "h3" === rr) this.transport = new mr.H3TransportTransport(this.events);
        else this.transport = new xr.WebSocketTransport(this.events)
      }
      connect(rr, Wr) {
        this.transport.connect.call(this.transport, rr, Wr)
      }
      send(rr) {
        this.transport.send(rr)
      }
      sendUnreliable(rr) {
        this.transport.sendUnreliable(rr)
      }
      close(rr, Wr) {
        this.transport.close(rr, Wr)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11803: (rr, Wr, or) => {
    var mr = or(11720);

    function xr(rr) {
      var Wr = Object.create(null);
      return rr && Object.keys(rr).forEach((function(or) {
        if ("default" !== or) {
          var mr = Object.getOwnPropertyDescriptor(rr, or);
          Object.defineProperty(Wr, or, mr.get ? mr : {
            enumerable: !0,
            get: function() {
              return rr[or]
            }
          })
        }
      })), Wr.default = rr, Object.freeze(Wr)
    }
    var Vr = xr(or(11809));
    Wr.HTTP = class {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = rr, this.headers = Wr
      }
      get(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", rr, Wr)
      }
      post(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", rr, Wr)
      }
      del(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", rr, Wr)
      }
      put(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", rr, Wr)
      }
      request(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Vr[rr](this.client.getHttpEndpoint(Wr), this.getOptions(or)).catch((rr => {
          var Wr;
          if (rr.aborted) throw new mr.AbortError("Request aborted");
          const or = rr.statusCode,
            xr = (null === (Wr = rr.data) || void 0 === Wr ? void 0 : Wr.error) || rr.statusMessage || rr.message;
          if (!or && !xr) throw rr;
          throw new mr.ServerError(or, xr)
        }))
      }
      getOptions(rr) {
        return rr.headers = Object.assign({}, this.headers, rr.headers), this.authToken && (rr.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (rr.withCredentials = !0), rr
      }
    }
  },
  11761: (rr, Wr) => {
    var or, mr;
    Wr.Protocol = void 0, (or = Wr.Protocol || (Wr.Protocol = {}))[or.HANDSHAKE = 9] = "HANDSHAKE", or[or.JOIN_ROOM = 10] = "JOIN_ROOM", or[or.ERROR = 11] = "ERROR", or[or.LEAVE_ROOM = 12] = "LEAVE_ROOM", or[or.ROOM_DATA = 13] = "ROOM_DATA", or[or.ROOM_STATE = 14] = "ROOM_STATE", or[or.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", or[or.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", or[or.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Wr.ErrorCode = void 0, (mr = Wr.ErrorCode || (Wr.ErrorCode = {}))[mr.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", mr[mr.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", mr[mr.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", mr[mr.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", mr[mr.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", mr[mr.AUTH_FAILED = 4215] = "AUTH_FAILED", mr[mr.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11728: (rr, Wr, or) => {
    var mr = or(11732),
      xr = or(11761),
      Vr = or(11769),
      Zr = or(11775),
      dr = or(11782),
      Rr = or(11746),
      gr = or(11788),
      Xr = or(11720),
      nr = or(11795);
    class Sr {
      constructor(rr, Wr) {
        this.onStateChange = dr.createSignal(), this.onError = dr.createSignal(), this.iK = dr.createSignal(), this.onJoin = dr.createSignal(), this.hasJoined = !1, this.onMessageHandlers = Zr.createNanoEvents(), this.roomId = null, this.name = rr, this.packr = new nr.Packr, this.packr.encode(void 0), Wr && (this.zD = new(Vr.getSerializer("schema")), this.rootSchema = Wr, this.zD.state = new Wr), this.onError(((rr, Wr) => {
          var or;
          return null === (or = console.warn) || void 0 === or ? void 0 : or.call(console, `colyseus.js - onError => (${rr}) ${Wr}`)
        })), this.iK((() => this.DS()))
      }
      connect(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          xr = arguments.length > 3 ? arguments[3] : void 0,
          Vr = arguments.length > 4 ? arguments[4] : void 0;
        const Zr = new mr.Connection(xr.protocol);
        if (or.connection = Zr, Zr.events.onmessage = Sr.prototype.onMessageCallback.bind(or), Zr.events.onclose = function(rr) {
            var mr;
            if (!or.hasJoined) return null === (mr = console.warn) || void 0 === mr || mr.call(console, `Room connection was closed unexpectedly (${rr.code}): ${rr.reason}`), void or.onError.invoke(rr.code, rr.reason);
            rr.code === Xr.CloseCode.DEVMODE_RESTART && Wr ? Wr() : (or.iK.invoke(rr.code, rr.reason), or.destroy())
          }, Zr.events.onerror = function(rr) {
            var Wr;
            null === (Wr = console.warn) || void 0 === Wr || Wr.call(console, `Room, onError (${rr.code}): ${rr.reason}`), or.onError.invoke(rr.code, rr.reason)
          }, "h3" === xr.protocol) {
          const Wr = new URL(rr);
          Zr.connect(Wr.origin, xr)
        } else Zr.connect(rr, Vr)
      }
      leave() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Wr => {
          this.iK((rr => Wr(rr))), this.connection ? rr ? (this.packr.buffer[0] = xr.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.iK.invoke(Xr.CloseCode.CONSENTED)
        }))
      }
      NS(rr, Wr) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(rr), Wr)
      }
      send(rr, Wr) {
        const or = {
          offset: 1
        };
        this.packr.buffer[0] = xr.Protocol.ROOM_DATA, "string" === typeof rr ? Rr.encode.string(this.packr.buffer, rr, or) : Rr.encode.number(this.packr.buffer, rr, or), this.packr.position = 0;
        const mr = void 0 !== Wr ? this.packr.pack(Wr, 2048 + or.offset) : this.packr.buffer.subarray(0, or.offset);
        this.connection.send(mr)
      }
      sendUnreliable(rr, Wr) {
        const or = {
          offset: 1
        };
        this.packr.buffer[0] = xr.Protocol.ROOM_DATA, "string" === typeof rr ? Rr.encode.string(this.packr.buffer, rr, or) : Rr.encode.number(this.packr.buffer, rr, or), this.packr.position = 0;
        const mr = void 0 !== Wr ? this.packr.pack(Wr, 2048 + or.offset) : this.packr.buffer.subarray(0, or.offset);
        this.connection.sendUnreliable(mr)
      }
      mF(rr, Wr) {
        const or = {
          offset: 1
        };
        if (this.packr.buffer[0] = xr.Protocol.ROOM_DATA_BYTES, "string" === typeof rr ? Rr.encode.string(this.packr.buffer, rr, or) : Rr.encode.number(this.packr.buffer, rr, or), Wr.byteLength + or.offset > this.packr.buffer.byteLength) {
          const rr = new Uint8Array(or.offset + Wr.byteLength);
          rr.set(this.packr.buffer), this.packr.useBuffer(rr)
        }
        this.packr.buffer.set(Wr, or.offset), this.connection.send(this.packr.buffer.subarray(0, or.offset + Wr.byteLength))
      }
      get state() {
        return this.zD.getState()
      }
      DS() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.iK.clear(), this.onMessageHandlers.events = {}, this.zD instanceof gr.QJ && (this.zD.fn.root.callbacks = {})
      }
      onMessageCallback(rr) {
        const Wr = new Uint8Array(rr.data),
          or = {
            offset: 1
          },
          mr = Wr[0];
        if (mr === xr.Protocol.JOIN_ROOM) {
          const rr = Rr.decode.utf8Read(Wr, or, Wr[or.offset++]);
          if (this.serializerId = Rr.decode.utf8Read(Wr, or, Wr[or.offset++]), !this.zD) {
            const rr = Vr.getSerializer(this.serializerId);
            this.zD = new rr
          }
          Wr.byteLength > or.offset && this.zD.handshake && this.zD.handshake(Wr, or), this.reconnectionToken = `${this.roomId}:${rr}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = xr.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (mr === xr.Protocol.ERROR) {
          const rr = Rr.decode.number(Wr, or),
            mr = Rr.decode.string(Wr, or);
          this.onError.invoke(rr, mr)
        } else if (mr === xr.Protocol.LEAVE_ROOM) this.leave();
        else if (mr === xr.Protocol.ROOM_STATE) this.zD.setState(Wr, or), this.onStateChange.invoke(this.zD.getState());
        else if (mr === xr.Protocol.ROOM_STATE_PATCH) this.zD.patch(Wr, or), this.onStateChange.invoke(this.zD.getState());
        else if (mr === xr.Protocol.ROOM_DATA) {
          const rr = Rr.decode.stringCheck(Wr, or) ? Rr.decode.string(Wr, or) : Rr.decode.number(Wr, or),
            mr = Wr.byteLength > or.offset ? nr.unpack(Wr, {
              start: or.offset
            }) : void 0;
          this.dispatchMessage(rr, mr)
        } else if (mr === xr.Protocol.ROOM_DATA_BYTES) {
          const rr = Rr.decode.stringCheck(Wr, or) ? Rr.decode.string(Wr, or) : Rr.decode.number(Wr, or);
          this.dispatchMessage(rr, Wr.subarray(or.offset))
        }
      }
      dispatchMessage(rr, Wr) {
        var or;
        const mr = this.getMessageHandlerKey(rr);
        this.onMessageHandlers.events[mr] ? this.onMessageHandlers.emit(mr, Wr) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", rr, Wr) : null === (or = console.warn) || void 0 === or || or.call(console, `colyseus.js: onMessage() not registered for type '${rr}'.`)
      }
      destroy() {
        this.zD && this.zD.teardown()
      }
      getMessageHandlerKey(rr) {
        switch (typeof rr) {
          case "string":
            return rr;
          case "number":
            return `i${rr}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    Wr.fE = Sr
  },
  11815: (rr, Wr, or) => {
    var mr = or(11717);
    let xr;

    function Vr() {
      if (!xr) try {
        xr = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (rr) {}
      return xr || "undefined" === typeof globalThis.indexedDB || (xr = new Zr), xr || (xr = {
        cache: {},
        setItem: function(rr, Wr) {
          this.cache[rr] = Wr
        },
        getItem: function(rr) {
          this.cache[rr]
        },
        removeItem: function(rr) {
          delete this.cache[rr]
        }
      }), xr
    }
    class Zr {
      constructor() {
        this.dbPromise = new Promise((rr => {
          const Wr = indexedDB.open("_colyseus_storage", 1);
          Wr.onupgradeneeded = () => Wr.result.createObjectStore("store"), Wr.onsuccess = () => rr(Wr.result)
        }))
      }
      tx(rr, Wr) {
        return mr.__awaiter(this, void 0, void 0, (function*() {
          const or = (yield this.dbPromise).transaction("store", rr).objectStore("store");
          return Wr(or)
        }))
      }
      setItem(rr, Wr) {
        return this.tx("readwrite", (or => or.put(Wr, rr))).then()
      }
      getItem(rr) {
        return mr.__awaiter(this, void 0, void 0, (function*() {
          const Wr = yield this.tx("readonly", (Wr => Wr.get(rr)));
          return new Promise((rr => {
            Wr.onsuccess = () => rr(Wr.result)
          }))
        }))
      }
      removeItem(rr) {
        return this.tx("readwrite", (Wr => Wr.delete(rr))).then()
      }
    }
    Wr.getItem = function(rr, Wr) {
      const or = Vr().getItem(rr);
      "undefined" !== typeof Promise && or instanceof Promise ? or.then((rr => Wr(rr))) : Wr(or)
    }, Wr.removeItem = function(rr) {
      Vr().removeItem(rr)
    }, Wr.setItem = function(rr, Wr) {
      Vr().setItem(rr, Wr)
    }
  },
  11775: (rr, Wr) => {
    Wr.createNanoEvents = () => ({
      emit(rr) {
        let Wr = this.events[rr] || [];
        for (var or = arguments.length, mr = new Array(or > 1 ? or - 1 : 0), xr = 1; xr < or; xr++) mr[xr - 1] = arguments[xr];
        for (let Vr = 0, Zr = Wr.length; Vr < Zr; Vr++) Wr[Vr](...mr)
      },
      events: {},
      on(rr, Wr) {
        var or;
        return (null === (or = this.events[rr]) || void 0 === or ? void 0 : or.push(Wr)) || (this.events[rr] = [Wr]), () => {
          var or;
          this.events[rr] = null === (or = this.events[rr]) || void 0 === or ? void 0 : or.filter((rr => Wr !== rr))
        }
      }
    })
  },
  11782: (rr, Wr) => {
    class or {
      constructor() {
        this.handlers = []
      }
      register(rr) {
        return this.handlers.push(rr), this
      }
      invoke() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        this.handlers.forEach((rr => rr.apply(this, Wr)))
      }
      invokeAsync() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        return Promise.all(this.handlers.map((rr => rr.apply(this, Wr))))
      }
      remove(rr) {
        const Wr = this.handlers.indexOf(rr);
        this.handlers[Wr] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Wr.EventEmitter = or, Wr.createSignal = function() {
      const rr = new or;

      function Wr(Wr) {
        return rr.register(Wr, null === this)
      }
      return Wr.once = Wr => {
        const or = function() {
          for (var mr = arguments.length, xr = new Array(mr), Vr = 0; Vr < mr; Vr++) xr[Vr] = arguments[Vr];
          Wr.apply(this, xr), rr.remove(or)
        };
        rr.register(or)
      }, Wr.remove = Wr => rr.remove(Wr), Wr.invoke = function() {
        return rr.invoke(...arguments)
      }, Wr.invokeAsync = function() {
        return rr.invokeAsync(...arguments)
      }, Wr.clear = () => rr.clear(), Wr
    }
  },
  11720: (rr, Wr) => {
    var or;
    Wr.CloseCode = void 0, (or = Wr.CloseCode || (Wr.CloseCode = {}))[or.CONSENTED = 4e3] = "CONSENTED", or[or.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class mr extends Error {
      constructor(rr, Wr) {
        super(Wr), this.name = "ServerError", this.code = rr
      }
    }
    class xr extends Error {
      constructor(rr) {
        super(rr), this.name = "AbortError"
      }
    }
    Wr.AbortError = xr, Wr.ServerError = mr
  },
  11699: (rr, Wr, or) => {
    or(11703);
    var mr = or(11712),
      xr = or(11761),
      Vr = or(11728),
      Zr = or(11812),
      dr = or(11720),
      Rr = or(11788),
      gr = or(11822),
      Xr = or(11769);
    Xr.registerSerializer("schema", Rr.QJ), Xr.registerSerializer("none", gr.NoneSerializer), Wr.Client = mr.Client, Wr.MatchMakeError = mr.MatchMakeError, Object.defineProperty(Wr, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return xr.ErrorCode
      }
    }), Object.defineProperty(Wr, "Protocol", {
      enumerable: !0,
      get: function() {
        return xr.Protocol
      }
    }), Wr.fE = Vr.fE, Wr.Auth = Zr.Auth, Wr.ServerError = dr.ServerError, Wr.QJ = Rr.QJ, Wr.getStateCallbacks = Rr.getStateCallbacks, Wr.registerSerializer = Xr.registerSerializer
  },
  11703: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = rr => null !== rr && "object" === typeof rr && rr.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11822: (rr, Wr) => {
    Wr.NoneSerializer = class {
      setState(rr) {}
      getState() {
        return null
      }
      patch(rr) {}
      teardown() {}
      handshake(rr) {}
    }
  },
  11788: (rr, Wr, or) => {
    var mr = or(11746);
    Wr.QJ = class {
      setState(rr, Wr) {
        this.fn.decode(rr, Wr)
      }
      getState() {
        return this.state
      }
      patch(rr, Wr) {
        return this.fn.decode(rr, Wr)
      }
      teardown() {
        this.fn.root.clearRefs()
      }
      handshake(rr, Wr) {
        this.state ? (mr.Reflection.decode(rr, Wr), this.fn = new mr.Decoder(this.state)) : (this.fn = mr.Reflection.decode(rr, Wr), this.state = this.fn.state)
      }
    }, Wr.getStateCallbacks = function(rr) {
      try {
        return mr.getDecoderStateCallbacks(rr.zD.fn)
      } catch (Wr) {
        return
      }
    }
  },
  11769: (rr, Wr) => {
    const or = {};
    Wr.getSerializer = function(rr) {
      const Wr = or[rr];
      if (!Wr) throw new Error("missing serializer: " + rr);
      return Wr
    }, Wr.registerSerializer = function(rr, Wr) {
      or[rr] = Wr
    }
  },
  11738: (rr, Wr, or) => {
    var mr = or(11717),
      xr = or(11746);
    Wr.H3TransportTransport = class {
      constructor(rr) {
        this.events = rr, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const or = Wr.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Wr.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(rr, or), this.wt.ready.then((rr => {
          console.log("WebTransport ready!", rr), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((rr => {
            this.reader = rr.value.readable.getReader(), this.writer = rr.value.writable.getWriter(), this.sendSeatReservation(Wr.room.roomId, Wr.sessionId, Wr.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((rr => {
            console.error("failed to read incoming stream", rr), console.error("TODO: close the connection")
          }))
        })).catch((rr => {
          console.log("WebTransport not ready!", rr), this._close()
        })), this.wt.closed.then((rr => {
          console.log("WebTransport closed w/ success", rr), this.events.onclose({
            code: rr.closeCode,
            reason: rr.reason
          })
        })).catch((rr => {
          console.log("WebTransport closed w/ error", rr), this.events.onerror(rr), this.events.onclose({
            code: rr.closeCode,
            reason: rr.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(rr) {
        const Wr = xr.encode.number(this.lengthPrefixBuffer, rr.length, {
            offset: 0
          }),
          or = new Uint8Array(Wr + rr.length);
        or.set(this.lengthPrefixBuffer.subarray(0, Wr), 0), or.set(rr, Wr), this.writer.write(or)
      }
      sendUnreliable(rr) {
        const Wr = xr.encode.number(this.lengthPrefixBuffer, rr.length, {
            offset: 0
          }),
          or = new Uint8Array(Wr + rr.length);
        or.set(this.lengthPrefixBuffer.subarray(0, Wr), 0), or.set(rr, Wr), this.unreliableWriter.write(or)
      }
      close(rr, Wr) {
        try {
          this.wt.close({
            closeCode: rr,
            reason: Wr
          })
        } catch (or) {
          console.error(or)
        }
      }
      readIncomingData() {
        return mr.__awaiter(this, void 0, void 0, (function*() {
          let rr;
          for (; this.isOpen;) {
            try {
              rr = yield this.reader.read();
              const Wr = rr.value,
                or = {
                  offset: 0
                };
              do {
                const rr = xr.decode.number(Wr, or);
                this.events.onmessage({
                  data: Wr.subarray(or.offset, or.offset + rr)
                }), or.offset += rr
              } while (or.offset < Wr.length)
            } catch (Wr) {
              -1 === Wr.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Wr);
              break
            }
            if (rr.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return mr.__awaiter(this, void 0, void 0, (function*() {
          let rr;
          for (; this.isOpen;) {
            try {
              rr = yield this.unreliableReader.read();
              const Wr = rr.value,
                or = {
                  offset: 0
                };
              do {
                const rr = xr.decode.number(Wr, or);
                this.events.onmessage({
                  data: Wr.subarray(or.offset, or.offset + rr)
                }), or.offset += rr
              } while (or.offset < Wr.length)
            } catch (Wr) {
              -1 === Wr.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Wr);
              break
            }
            if (rr.done) break
          }
        }))
      }
      sendSeatReservation(rr, Wr, or) {
        const mr = {
            offset: 0
          },
          Vr = [];
        xr.encode.string(Vr, rr, mr), xr.encode.string(Vr, Wr, mr), or && xr.encode.string(Vr, or, mr), this.writer.write(new Uint8Array(Vr).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11753: (rr, Wr, or) => {
    var mr = or(11759);
    const xr = globalThis.WebSocket || mr;
    Wr.WebSocketTransport = class {
      constructor(rr) {
        this.events = rr
      }
      send(rr) {
        this.ws.send(rr)
      }
      sendUnreliable(rr) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(rr, Wr) {
        try {
          this.ws = new xr(rr, {
            headers: Wr,
            protocols: this.protocols
          })
        } catch (or) {
          this.ws = new xr(rr, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(rr, Wr) {
        this.ws.close(rr, Wr)
      }
      get isOpen() {
        return this.ws.readyState === xr.OPEN
      }
    }
  },
  11759: rr => {
    rr.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11809: (rr, Wr, or) => {
    function mr(rr, Wr) {
      Wr.headers = rr.headers || {}, Wr.statusMessage = rr.statusText, Wr.statusCode = rr.status, Wr.data = rr.response
    }

    function xr(rr, Wr, or) {
      return new Promise((function(xr, Vr) {
        or = or || {};
        var Zr, dr, Rr, gr = new XMLHttpRequest,
          Xr = or.body,
          nr = or.headers || {};
        for (Zr in or.timeout && (gr.timeout = or.timeout), gr.ontimeout = gr.onerror = function(rr) {
            rr.timeout = "timeout" == rr.type, Vr(rr)
          }, gr.onabort = function(rr) {
            rr.aborted = !0, Vr(rr)
          }, gr.open(rr, Wr.href || Wr), gr.onload = function() {
            for (Rr = gr.getAllResponseHeaders().trim().split(/[\r\n]+/), mr(gr, gr); dr = Rr.shift();) dr = dr.split(": "), gr.headers[dr.shift().toLowerCase()] = dr.join(": ");
            if ((dr = gr.headers["content-type"]) && ~dr.indexOf("application/json")) try {
              gr.data = JSON.parse(gr.data, or.reviver)
            } catch (rr) {
              return mr(gr, rr), Vr(rr)
            }(gr.status >= 400 ? Vr : xr)(gr)
          }, typeof FormData < "u" && Xr instanceof FormData || Xr && "object" == typeof Xr && (nr["content-type"] = "application/json", Xr = JSON.stringify(Xr)), gr.withCredentials = !!or.withCredentials, nr) gr.setRequestHeader(Zr, nr[Zr]);
        gr.send(Xr), or.signal && or.signal.addEventListener("abort", (function() {
          gr.abort()
        }))
      }))
    }
    or.r(Wr), or.d(Wr, {
      del: () => Rr,
      get: () => Vr,
      patch: () => dr,
      post: () => Zr,
      put: () => gr,
      send: () => xr
    });
    var Vr = xr.bind(xr, "GET"),
      Zr = xr.bind(xr, "POST"),
      dr = xr.bind(xr, "PATCH"),
      Rr = xr.bind(xr, "DELETE"),
      gr = xr.bind(xr, "PUT")
  },
  11795: (rr, Wr, or) => {
    var mr, xr, Vr;
    or.r(Wr), or.d(Wr, {
      ALWAYS: () => TW,
      C1: () => Lr,
      DECIMAL_FIT: () => sW,
      DECIMAL_ROUND: () => YW,
      Decoder: () => RW,
      Encoder: () => HW,
      FLOAT32_OPTIONS: () => EW,
      NEVER: () => uW,
      Packr: () => cW,
      RESERVE_START_SPACE: () => PW,
      RESET_BUFFER_MODE: () => iW,
      REUSE_BUFFER_MODE: () => yW,
      Unpackr: () => Ar,
      addExtension: () => IW,
      clearSource: () => ZW,
      decode: () => SW,
      decodeIter: () => jW,
      encode: () => qW,
      encodeIter: () => ro,
      isNativeAccelerationEnabled: () => vr,
      mapsAsObjects: () => oo,
      pack: () => JW,
      roundFloat32: () => pW,
      unpack: () => XW,
      unpackMultiple: () => nW,
      useRecords: () => Wo
    });
    try {
      mr = new TextDecoder
    } catch (mo) {}
    var Zr = 0;
    const dr = [];
    var Rr, gr, Xr, nr, Sr, Er = dr,
      Br = 0,
      Nr = {},
      Ur = 0,
      zr = 0,
      Dr = [],
      pr = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class Kr {}
    const Lr = new Kr;
    Lr.name = "MessagePack 0xC1";
    var lr, Qr, Fr, ar = !1,
      Cr = 2;
    try {
      new Function("")
    } catch (mo) {
      Cr = 1 / 0
    }
    class Ar {
      constructor(rr) {
        rr && (!1 === rr.useRecords && void 0 === rr.mapsAsObjects && (rr.mapsAsObjects = !0), rr.sequential && !1 !== rr.trusted && (rr.trusted = !0, rr.structures || 0 == rr.useRecords || (rr.structures = [], rr.maxSharedStructures || (rr.maxSharedStructures = 0))), rr.structures ? rr.structures.sharedLength = rr.structures.length : rr.getStructures && ((rr.structures = []).uninitialized = !0, rr.structures.sharedLength = 0), rr.int64AsNumber && (rr.int64AsType = "number")), Object.assign(this, rr)
      }
      unpack(rr, Wr) {
        if (xr) return VW((() => (ZW(), this ? this.unpack(rr, Wr) : Ar.prototype.unpack.call(pr, rr, Wr))));
        rr.buffer || rr.constructor !== ArrayBuffer || (rr = "undefined" !== typeof Buffer ? Buffer.from(rr) : new Uint8Array(rr)), "object" === typeof Wr ? (Vr = Wr.end || rr.length, Zr = Wr.start || 0) : (Zr = 0, Vr = Wr > -1 ? Wr : rr.length), Br = 0, zr = 0, gr = null, Er = dr, Xr = null, xr = rr;
        try {
          Sr = rr.dataView || (rr.dataView = new DataView(rr.buffer, rr.byteOffset, rr.byteLength))
        } catch (mo) {
          if (xr = null, rr instanceof Uint8Array) throw mo;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (rr && "object" == typeof rr ? rr.constructor.name : typeof rr))
        }
        if (this instanceof Ar) {
          if (Nr = this, this.structures) return Rr = this.structures, fr(Wr);
          (!Rr || Rr.length > 0) && (Rr = [])
        } else Nr = pr, (!Rr || Rr.length > 0) && (Rr = []);
        return fr(Wr)
      }
      unpackMultiple(rr, Wr) {
        let or, mr = 0;
        try {
          ar = !0;
          let xr = rr.length,
            Vr = this ? this.unpack(rr, xr) : gW.unpack(rr, xr);
          if (!Wr) {
            for (or = [Vr]; Zr < xr;) mr = Zr, or.push(fr());
            return or
          }
          if (!1 === Wr(Vr, mr, Zr)) return;
          for (; Zr < xr;)
            if (mr = Zr, !1 === Wr(fr(), mr, Zr)) return
        } catch (mo) {
          throw mo.lastPosition = mr, mo.values = or, mo
        } finally {
          ar = !1, ZW()
        }
      }
      _mergeStructures(rr, Wr) {
        Qr && (rr = Qr.call(this, rr)), rr = rr || [], Object.isFrozen(rr) && (rr = rr.map((rr => rr.slice(0))));
        for (let or = 0, mr = rr.length; or < mr; or++) {
          let Wr = rr[or];
          Wr && (Wr.isShared = !0, or >= 32 && (Wr.highByte = or - 32 >> 5))
        }
        rr.sharedLength = rr.length;
        for (let or in Wr || [])
          if (or >= 0) {
            let mr = rr[or],
              xr = Wr[or];
            xr && (mr && ((rr.restoreStructures || (rr.restoreStructures = []))[or] = mr), rr[or] = xr)
          } return this.structures = rr
      }
      decode(rr, Wr) {
        return this.unpack(rr, Wr)
      }
    }

    function fr(rr) {
      try {
        if (!Nr.trusted && !ar) {
          let rr = Rr.sharedLength || 0;
          rr < Rr.length && (Rr.length = rr)
        }
        let Wr;
        if (Nr.randomAccessStructure && xr[Zr] < 64 && xr[Zr] >= 32 && lr ? (Wr = lr(xr, Zr, Vr, Nr), xr = null, rr && rr.lazy || !Wr || (Wr = Wr.toJSON()), Zr = Vr) : Wr = Or(), Xr && (Zr = Xr.postBundlePosition, Xr = null), ar && (Rr.restoreStructures = null), Zr == Vr) Rr && Rr.restoreStructures && wr(), Rr = null, xr = null, nr && (nr = null);
        else {
          if (Zr > Vr) throw new Error("Unexpected end of MessagePack data");
          if (!ar) {
            let rr;
            try {
              rr = JSON.stringify(Wr, ((rr, Wr) => "bigint" === typeof Wr ? `${Wr}n` : Wr)).slice(0, 100)
            } catch (mo) {
              rr = "(JSON view not available " + mo + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + rr)
          }
        }
        return Wr
      } catch (mo) {
        throw Rr && Rr.restoreStructures && wr(), ZW(), (mo instanceof RangeError || mo.message.startsWith("Unexpected end of buffer") || Zr > Vr) && (mo.incomplete = !0), mo
      }
    }

    function wr() {
      for (let rr in Rr.restoreStructures) Rr[rr] = Rr.restoreStructures[rr];
      Rr.restoreStructures = null
    }

    function Or() {
      let rr = xr[Zr++];
      if (rr < 160) {
        if (rr < 128) {
          if (rr < 64) return rr;
          {
            let Wr = Rr[63 & rr] || Nr.getStructures && br()[63 & rr];
            return Wr ? (Wr.read || (Wr.read = hr(Wr, 63 & rr)), Wr.read()) : rr
          }
        }
        if (rr < 144) {
          if (rr -= 128, Nr.mapsAsObjects) {
            let Wr = {};
            for (let or = 0; or < rr; or++) {
              let rr = Pr();
              "__proto__" === rr && (rr = "__proto_"), Wr[rr] = Or()
            }
            return Wr
          } {
            let Wr = new Map;
            for (let or = 0; or < rr; or++) Wr.set(Or(), Or());
            return Wr
          }
        } {
          rr -= 144;
          let Wr = new Array(rr);
          for (let or = 0; or < rr; or++) Wr[or] = Or();
          return Nr.freezeData ? Object.freeze(Wr) : Wr
        }
      }
      if (rr < 192) {
        let Wr = rr - 160;
        if (zr >= Zr) return gr.slice(Zr - Ur, (Zr += Wr) - Ur);
        if (0 == zr && Vr < 140) {
          let rr = Wr < 16 ? Tr(Wr) : ur(Wr);
          if (null != rr) return rr
        }
        return Gr(Wr)
      } {
        let Wr;
        switch (rr) {
          case 192:
            return null;
          case 193:
            return Xr ? (Wr = Or(), Wr > 0 ? Xr[1].slice(Xr.position1, Xr.position1 += Wr) : Xr[0].slice(Xr.position0, Xr.position0 -= Wr)) : Lr;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Wr = xr[Zr++], void 0 === Wr) throw new Error("Unexpected end of buffer");
            return sr(Wr);
          case 197:
            return Wr = Sr.getUint16(Zr), Zr += 2, sr(Wr);
          case 198:
            return Wr = Sr.getUint32(Zr), Zr += 4, sr(Wr);
          case 199:
            return yr(xr[Zr++]);
          case 200:
            return Wr = Sr.getUint16(Zr), Zr += 2, yr(Wr);
          case 201:
            return Wr = Sr.getUint32(Zr), Zr += 4, yr(Wr);
          case 202:
            if (Wr = Sr.getFloat32(Zr), Nr.useFloat32 > 2) {
              let rr = dW[(127 & xr[Zr]) << 1 | xr[Zr + 1] >> 7];
              return Zr += 4, (rr * Wr + (Wr > 0 ? .5 : -.5) | 0) / rr
            }
            return Zr += 4, Wr;
          case 203:
            return Wr = Sr.getFloat64(Zr), Zr += 8, Wr;
          case 204:
            return xr[Zr++];
          case 205:
            return Wr = Sr.getUint16(Zr), Zr += 2, Wr;
          case 206:
            return Wr = Sr.getUint32(Zr), Zr += 4, Wr;
          case 207:
            return "number" === Nr.int64AsType ? (Wr = 4294967296 * Sr.getUint32(Zr), Wr += Sr.getUint32(Zr + 4)) : "string" === Nr.int64AsType ? Wr = Sr.getBigUint64(Zr).toString() : "auto" === Nr.int64AsType ? (Wr = Sr.getBigUint64(Zr), Wr <= BigInt(2) << BigInt(52) && (Wr = Number(Wr))) : Wr = Sr.getBigUint64(Zr), Zr += 8, Wr;
          case 208:
            return Sr.getInt8(Zr++);
          case 209:
            return Wr = Sr.getInt16(Zr), Zr += 2, Wr;
          case 210:
            return Wr = Sr.getInt32(Zr), Zr += 4, Wr;
          case 211:
            return "number" === Nr.int64AsType ? (Wr = 4294967296 * Sr.getInt32(Zr), Wr += Sr.getUint32(Zr + 4)) : "string" === Nr.int64AsType ? Wr = Sr.getBigInt64(Zr).toString() : "auto" === Nr.int64AsType ? (Wr = Sr.getBigInt64(Zr), Wr >= BigInt(-2) << BigInt(52) && Wr <= BigInt(2) << BigInt(52) && (Wr = Number(Wr))) : Wr = Sr.getBigInt64(Zr), Zr += 8, Wr;
          case 212:
            if (Wr = xr[Zr++], 114 == Wr) return rW(63 & xr[Zr++]);
            {
              let rr = Dr[Wr];
              if (rr) return rr.read ? (Zr++, rr.read(Or())) : rr.noBuffer ? (Zr++, rr()) : rr(xr.subarray(Zr, ++Zr));
              throw new Error("Unknown extension " + Wr)
            }
          case 213:
            return Wr = xr[Zr], 114 == Wr ? (Zr++, rW(63 & xr[Zr++], xr[Zr++])) : yr(2);
          case 214:
            return yr(4);
          case 215:
            return yr(8);
          case 216:
            return yr(16);
          case 217:
            return Wr = xr[Zr++], zr >= Zr ? gr.slice(Zr - Ur, (Zr += Wr) - Ur) : tr(Wr);
          case 218:
            return Wr = Sr.getUint16(Zr), zr >= (Zr += 2) ? gr.slice(Zr - Ur, (Zr += Wr) - Ur) : er(Wr);
          case 219:
            return Wr = Sr.getUint32(Zr), zr >= (Zr += 4) ? gr.slice(Zr - Ur, (Zr += Wr) - Ur) : Ir(Wr);
          case 220:
            return Wr = Sr.getUint16(Zr), Zr += 2, Jr(Wr);
          case 221:
            return Wr = Sr.getUint32(Zr), Zr += 4, Jr(Wr);
          case 222:
            return Wr = Sr.getUint16(Zr), Zr += 2, qr(Wr);
          case 223:
            return Wr = Sr.getUint32(Zr), Zr += 4, qr(Wr);
          default:
            if (rr >= 224) return rr - 256;
            if (void 0 === rr) {
              let rr = new Error("Unexpected end of MessagePack data");
              throw rr.incomplete = !0, rr
            }
            throw new Error("Unknown MessagePack token " + rr)
        }
      }
    }
    const kr = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function hr(rr, Wr) {
      function or() {
        if (or.count++ > Cr) {
          let or = rr.read = new Function("r", "return function(){return " + (Nr.freezeData ? "Object.freeze" : "") + "({" + rr.map((rr => "__proto__" === rr ? "__proto_:r()" : kr.test(rr) ? rr + ":r()" : "[" + JSON.stringify(rr) + "]:r()")).join(",") + "})}")(Or);
          return 0 === rr.highByte && (rr.read = cr(Wr, rr.read)), or()
        }
        let mr = {};
        for (let Wr = 0, or = rr.length; Wr < or; Wr++) {
          let or = rr[Wr];
          "__proto__" === or && (or = "__proto_"), mr[or] = Or()
        }
        return Nr.freezeData ? Object.freeze(mr) : mr
      }
      return or.count = 0, 0 === rr.highByte ? cr(Wr, or) : or
    }
    const cr = (rr, Wr) => function() {
      let or = xr[Zr++];
      if (0 === or) return Wr();
      let mr = rr < 32 ? -(rr + (or << 5)) : rr + (or << 5),
        Vr = Rr[mr] || br()[mr];
      if (!Vr) throw new Error("Record id is not defined for " + mr);
      return Vr.read || (Vr.read = hr(Vr, rr)), Vr.read()
    };

    function br() {
      let rr = VW((() => (xr = null, Nr.getStructures())));
      return Rr = Nr._mergeStructures(rr, Rr)
    }
    var Gr = Mr,
      tr = Mr,
      er = Mr,
      Ir = Mr;
    let vr = !1;

    function Mr(rr) {
      let Wr;
      if (rr < 16 && (Wr = Tr(rr))) return Wr;
      if (rr > 64 && mr) return mr.decode(xr.subarray(Zr, Zr += rr));
      const or = Zr + rr,
        Vr = [];
      for (Wr = ""; Zr < or;) {
        const rr = xr[Zr++];
        if (0 === (128 & rr)) Vr.push(rr);
        else if (192 === (224 & rr)) {
          const Wr = 63 & xr[Zr++];
          Vr.push((31 & rr) << 6 | Wr)
        } else if (224 === (240 & rr)) {
          const Wr = 63 & xr[Zr++],
            or = 63 & xr[Zr++];
          Vr.push((31 & rr) << 12 | Wr << 6 | or)
        } else if (240 === (248 & rr)) {
          let Wr = (7 & rr) << 18 | (63 & xr[Zr++]) << 12 | (63 & xr[Zr++]) << 6 | 63 & xr[Zr++];
          Wr > 65535 && (Wr -= 65536, Vr.push(Wr >>> 10 & 1023 | 55296), Wr = 56320 | 1023 & Wr), Vr.push(Wr)
        } else Vr.push(rr);
        Vr.length >= 4096 && (Wr += Hr.apply(String, Vr), Vr.length = 0)
      }
      return Vr.length > 0 && (Wr += Hr.apply(String, Vr)), Wr
    }

    function Jr(rr) {
      let Wr = new Array(rr);
      for (let or = 0; or < rr; or++) Wr[or] = Or();
      return Nr.freezeData ? Object.freeze(Wr) : Wr
    }

    function qr(rr) {
      if (Nr.mapsAsObjects) {
        let Wr = {};
        for (let or = 0; or < rr; or++) {
          let rr = Pr();
          "__proto__" === rr && (rr = "__proto_"), Wr[rr] = Or()
        }
        return Wr
      } {
        let Wr = new Map;
        for (let or = 0; or < rr; or++) Wr.set(Or(), Or());
        return Wr
      }
    }
    var Hr = String.fromCharCode;

    function ur(rr) {
      let Wr = Zr,
        or = new Array(rr);
      for (let mr = 0; mr < rr; mr++) {
        const rr = xr[Zr++];
        if ((128 & rr) > 0) return void(Zr = Wr);
        or[mr] = rr
      }
      return Hr.apply(String, or)
    }

    function Tr(rr) {
      if (rr < 4) {
        if (rr < 2) {
          if (0 === rr) return "";
          {
            let rr = xr[Zr++];
            return (128 & rr) > 1 ? void(Zr -= 1) : Hr(rr)
          }
        } {
          let Wr = xr[Zr++],
            or = xr[Zr++];
          if ((128 & Wr) > 0 || (128 & or) > 0) return void(Zr -= 2);
          if (rr < 3) return Hr(Wr, or);
          let mr = xr[Zr++];
          return (128 & mr) > 0 ? void(Zr -= 3) : Hr(Wr, or, mr)
        }
      } {
        let Wr = xr[Zr++],
          or = xr[Zr++],
          mr = xr[Zr++],
          Vr = xr[Zr++];
        if ((128 & Wr) > 0 || (128 & or) > 0 || (128 & mr) > 0 || (128 & Vr) > 0) return void(Zr -= 4);
        if (rr < 6) {
          if (4 === rr) return Hr(Wr, or, mr, Vr);
          {
            let rr = xr[Zr++];
            return (128 & rr) > 0 ? void(Zr -= 5) : Hr(Wr, or, mr, Vr, rr)
          }
        }
        if (rr < 8) {
          let dr = xr[Zr++],
            Rr = xr[Zr++];
          if ((128 & dr) > 0 || (128 & Rr) > 0) return void(Zr -= 6);
          if (rr < 7) return Hr(Wr, or, mr, Vr, dr, Rr);
          let gr = xr[Zr++];
          return (128 & gr) > 0 ? void(Zr -= 7) : Hr(Wr, or, mr, Vr, dr, Rr, gr)
        } {
          let dr = xr[Zr++],
            Rr = xr[Zr++],
            gr = xr[Zr++],
            Xr = xr[Zr++];
          if ((128 & dr) > 0 || (128 & Rr) > 0 || (128 & gr) > 0 || (128 & Xr) > 0) return void(Zr -= 8);
          if (rr < 10) {
            if (8 === rr) return Hr(Wr, or, mr, Vr, dr, Rr, gr, Xr);
            {
              let rr = xr[Zr++];
              return (128 & rr) > 0 ? void(Zr -= 9) : Hr(Wr, or, mr, Vr, dr, Rr, gr, Xr, rr)
            }
          }
          if (rr < 12) {
            let nr = xr[Zr++],
              Sr = xr[Zr++];
            if ((128 & nr) > 0 || (128 & Sr) > 0) return void(Zr -= 10);
            if (rr < 11) return Hr(Wr, or, mr, Vr, dr, Rr, gr, Xr, nr, Sr);
            let Er = xr[Zr++];
            return (128 & Er) > 0 ? void(Zr -= 11) : Hr(Wr, or, mr, Vr, dr, Rr, gr, Xr, nr, Sr, Er)
          } {
            let nr = xr[Zr++],
              Sr = xr[Zr++],
              Er = xr[Zr++],
              Br = xr[Zr++];
            if ((128 & nr) > 0 || (128 & Sr) > 0 || (128 & Er) > 0 || (128 & Br) > 0) return void(Zr -= 12);
            if (rr < 14) {
              if (12 === rr) return Hr(Wr, or, mr, Vr, dr, Rr, gr, Xr, nr, Sr, Er, Br);
              {
                let rr = xr[Zr++];
                return (128 & rr) > 0 ? void(Zr -= 13) : Hr(Wr, or, mr, Vr, dr, Rr, gr, Xr, nr, Sr, Er, Br, rr)
              }
            } {
              let Nr = xr[Zr++],
                Ur = xr[Zr++];
              if ((128 & Nr) > 0 || (128 & Ur) > 0) return void(Zr -= 14);
              if (rr < 15) return Hr(Wr, or, mr, Vr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur);
              let zr = xr[Zr++];
              return (128 & zr) > 0 ? void(Zr -= 15) : Hr(Wr, or, mr, Vr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur, zr)
            }
          }
        }
      }
    }

    function Yr() {
      let rr, Wr = xr[Zr++];
      if (Wr < 192) rr = Wr - 160;
      else switch (Wr) {
        case 217:
          rr = xr[Zr++];
          break;
        case 218:
          rr = Sr.getUint16(Zr), Zr += 2;
          break;
        case 219:
          rr = Sr.getUint32(Zr), Zr += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Mr(rr)
    }

    function sr(rr) {
      return Nr.copyBuffers ? Uint8Array.prototype.slice.call(xr, Zr, Zr += rr) : xr.subarray(Zr, Zr += rr)
    }

    function yr(rr) {
      let Wr = xr[Zr++];
      if (Dr[Wr]) {
        let or;
        return Dr[Wr](xr.subarray(Zr, or = Zr += rr), (rr => {
          Zr = rr;
          try {
            return Or()
          } finally {
            Zr = or
          }
        }))
      }
      throw new Error("Unknown extension type " + Wr)
    }
    var ir = new Array(4096);

    function Pr() {
      let rr = xr[Zr++];
      if (!(rr >= 160 && rr < 192)) return Zr--, jr(Or());
      if (rr -= 160, zr >= Zr) return gr.slice(Zr - Ur, (Zr += rr) - Ur);
      if (!(0 == zr && Vr < 180)) return Gr(rr);
      let Wr, or = 4095 & (rr << 5 ^ (rr > 1 ? Sr.getUint16(Zr) : rr > 0 ? xr[Zr] : 0)),
        mr = ir[or],
        dr = Zr,
        Rr = Zr + rr - 3,
        Xr = 0;
      if (mr && mr.bytes == rr) {
        for (; dr < Rr;) {
          if (Wr = Sr.getUint32(dr), Wr != mr[Xr++]) {
            dr = 1879048192;
            break
          }
          dr += 4
        }
        for (Rr += 3; dr < Rr;)
          if (Wr = xr[dr++], Wr != mr[Xr++]) {
            dr = 1879048192;
            break
          } if (dr === Rr) return Zr = dr, mr.string;
        Rr -= 3, dr = Zr
      }
      for (mr = [], ir[or] = mr, mr.bytes = rr; dr < Rr;) Wr = Sr.getUint32(dr), mr.push(Wr), dr += 4;
      for (Rr += 3; dr < Rr;) Wr = xr[dr++], mr.push(Wr);
      let nr = rr < 16 ? Tr(rr) : ur(rr);
      return mr.string = null != nr ? nr : Gr(rr)
    }

    function jr(rr) {
      if ("string" === typeof rr) return rr;
      if ("number" === typeof rr || "boolean" === typeof rr || "bigint" === typeof rr) return rr.toString();
      if (null == rr) return rr + "";
      if (Nr.allowArraysInMapKeys && Array.isArray(rr) && rr.flat().every((rr => ["string", "number", "boolean", "bigint"].includes(typeof rr)))) return rr.flat().toString();
      throw new Error("Invalid property type for record: " + typeof rr)
    }
    const rW = (rr, Wr) => {
      let or = Or().map(jr),
        mr = rr;
      void 0 !== Wr && (rr = rr < 32 ? -((Wr << 5) + rr) : (Wr << 5) + rr, or.highByte = Wr);
      let xr = Rr[rr];
      return xr && (xr.isShared || ar) && ((Rr.restoreStructures || (Rr.restoreStructures = []))[rr] = xr), Rr[rr] = or, or.read = hr(or, mr), or.read()
    };
    Dr[0] = () => {}, Dr[0].noBuffer = !0, Dr[66] = rr => {
      let Wr = rr.length,
        or = BigInt(128 & rr[0] ? rr[0] - 256 : rr[0]);
      for (let mr = 1; mr < Wr; mr++) or <<= BigInt(8), or += BigInt(rr[mr]);
      return or
    };
    let WW = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Dr[101] = () => {
      let rr = Or();
      return (WW[rr[0]] || Error)(rr[1], {
        cause: rr[2]
      })
    }, Dr[105] = rr => {
      if (!1 === Nr.structuredClone) throw new Error("Structured clone extension is disabled");
      let Wr = Sr.getUint32(Zr - 4);
      nr || (nr = new Map);
      let or, mr = xr[Zr];
      or = mr >= 144 && mr < 160 || 220 == mr || 221 == mr ? [] : {};
      let Vr = {
        target: or
      };
      nr.set(Wr, Vr);
      let dr = Or();
      return Vr.used ? Object.assign(or, dr) : (Vr.target = dr, dr)
    }, Dr[112] = rr => {
      if (!1 === Nr.structuredClone) throw new Error("Structured clone extension is disabled");
      let Wr = Sr.getUint32(Zr - 4),
        or = nr.get(Wr);
      return or.used = !0, or.target
    }, Dr[115] = () => new Set(Or());
    const oW = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((rr => rr + "Array"));
    let mW = "object" === typeof globalThis ? globalThis : window;
    Dr[116] = rr => {
      let Wr = rr[0],
        or = oW[Wr];
      if (!or) {
        if (16 === Wr) {
          let Wr = new ArrayBuffer(rr.length - 1);
          return new Uint8Array(Wr).set(rr.subarray(1)), Wr
        }
        throw new Error("Could not find typed array for code " + Wr)
      }
      return new mW[or](Uint8Array.prototype.slice.call(rr, 1).buffer)
    }, Dr[120] = () => {
      let rr = Or();
      return new RegExp(rr[0], rr[1])
    };
    const xW = [];

    function VW(rr) {
      Fr && Fr();
      let Wr = Vr,
        or = Zr,
        mr = Br,
        dr = Ur,
        Dr = zr,
        pr = gr,
        Kr = Er,
        Lr = nr,
        lr = Xr,
        Qr = new Uint8Array(xr.slice(0, Vr)),
        Cr = Rr,
        Ar = Rr.slice(0, Rr.length),
        fr = Nr,
        wr = ar,
        Or = rr();
      return Vr = Wr, Zr = or, Br = mr, Ur = dr, zr = Dr, gr = pr, Er = Kr, nr = Lr, Xr = lr, xr = Qr, ar = wr, (Rr = Cr).splice(0, Rr.length, ...Ar), Nr = fr, Sr = new DataView(xr.buffer, xr.byteOffset, xr.byteLength), Or
    }

    function ZW() {
      xr = null, nr = null, Rr = null
    }
    Dr[98] = rr => {
      let Wr = (rr[0] << 24) + (rr[1] << 16) + (rr[2] << 8) + rr[3],
        or = Zr;
      return Zr += Wr - rr.length, Xr = xW, (Xr = [Yr(), Yr()]).position0 = 0, Xr.position1 = 0, Xr.postBundlePosition = Zr, Zr = or, Or()
    }, Dr[255] = rr => 4 == rr.length ? new Date(1e3 * (16777216 * rr[0] + (rr[1] << 16) + (rr[2] << 8) + rr[3])) : 8 == rr.length ? new Date(((rr[0] << 22) + (rr[1] << 14) + (rr[2] << 6) + (rr[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & rr[3]) + 16777216 * rr[4] + (rr[5] << 16) + (rr[6] << 8) + rr[7])) : 12 == rr.length ? new Date(((rr[0] << 24) + (rr[1] << 16) + (rr[2] << 8) + rr[3]) / 1e6 + 1e3 * ((128 & rr[4] ? -281474976710656 : 0) + 1099511627776 * rr[6] + 4294967296 * rr[7] + 16777216 * rr[8] + (rr[9] << 16) + (rr[10] << 8) + rr[11])) : new Date("invalid");
    const dW = new Array(147);
    for (let xo = 0; xo < 256; xo++) dW[xo] = +("1e" + Math.floor(45.15 - .30103 * xo));
    const RW = Ar;
    var gW = new Ar({
      useRecords: !1
    });
    const XW = gW.unpack,
      nW = gW.unpackMultiple,
      SW = gW.unpack,
      EW = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let BW, NW, UW, zW = new Float32Array(1),
      DW = new Uint8Array(zW.buffer, 0, 4);

    function pW(rr) {
      zW[0] = rr;
      let Wr = dW[(127 & DW[3]) << 1 | DW[2] >> 7];
      return (Wr * rr + (rr > 0 ? .5 : -.5) | 0) / Wr
    }
    try {
      BW = new TextEncoder
    } catch (mo) {}
    const KW = "undefined" !== typeof Buffer,
      LW = KW ? function(rr) {
        return Buffer.allocUnsafeSlow(rr)
      } : Uint8Array,
      lW = KW ? Buffer : Uint8Array,
      QW = KW ? 4294967296 : 2144337920;
    let FW, aW, CW, AW, fW, wW = 0,
      OW = null;
    const kW = /[\u0080-\uFFFF]/,
      hW = Symbol("record-id");
    class cW extends Ar {
      constructor(rr) {
        let Wr, or, mr, xr;
        super(rr), this.offset = 0;
        let Vr = lW.prototype.utf8Write ? function(rr, Wr) {
            return FW.utf8Write(rr, Wr, FW.byteLength - Wr)
          } : !(!BW || !BW.encodeInto) && function(rr, Wr) {
            return BW.encodeInto(rr, FW.subarray(Wr)).written
          },
          Zr = this;
        rr || (rr = {});
        let dr = rr && rr.sequential,
          Rr = rr.structures || rr.saveStructures,
          gr = rr.maxSharedStructures;
        if (null == gr && (gr = Rr ? 32 : 0), gr > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        rr.structuredClone && void 0 == rr.moreTypes && (this.moreTypes = !0);
        let Xr = rr.maxOwnStructures;
        null == Xr && (Xr = Rr ? 32 : 64), this.structures || 0 == rr.useRecords || (this.structures = []);
        let nr = gr > 32 || Xr + gr > 64,
          Sr = gr + 64,
          Er = gr + Xr + 64;
        if (Er > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Br = [],
          Nr = 0,
          Ur = 0;
        this.pack = this.encode = function(rr, Vr) {
          if (FW || (FW = new LW(8192), CW = FW.dataView || (FW.dataView = new DataView(FW.buffer, 0, 8192)), wW = 0), AW = FW.length - 10, AW - wW < 2048 ? (FW = new LW(FW.length), CW = FW.dataView || (FW.dataView = new DataView(FW.buffer, 0, FW.length)), AW = FW.length - 10, wW = 0) : wW = wW + 7 & 2147483640, Wr = wW, Vr & PW && (wW += 255 & Vr), xr = Zr.structuredClone ? new Map : null, Zr.bundleStrings && "string" !== typeof rr ? (OW = [], OW.size = 1 / 0) : OW = null, mr = Zr.structures, mr) {
            mr.uninitialized && (mr = Zr._mergeStructures(Zr.getStructures()));
            let rr = mr.sharedLength || 0;
            if (rr > gr) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + mr.sharedLength);
            if (!mr.transitions) {
              mr.transitions = Object.create(null);
              for (let Wr = 0; Wr < rr; Wr++) {
                let rr = mr[Wr];
                if (!rr) continue;
                let or, xr = mr.transitions;
                for (let Wr = 0, mr = rr.length; Wr < mr; Wr++) {
                  let mr = rr[Wr];
                  or = xr[mr], or || (or = xr[mr] = Object.create(null)), xr = or
                }
                xr[hW] = Wr + 64
              }
              this.lastNamedStructuresLength = rr
            }
            dr || (mr.nextId = rr + 64)
          }
          let Rr;
          or && (or = !1);
          try {
            Zr.randomAccessStructure && rr && rr.constructor && rr.constructor === Object ? Ar(rr) : pr(rr);
            let or = OW;
            if (OW && eW(Wr, pr, 0), xr && xr.idsToInsert) {
              let rr = xr.idsToInsert.sort(((rr, Wr) => rr.offset > Wr.offset ? 1 : -1)),
                mr = rr.length,
                Vr = -1;
              for (; or && mr > 0;) {
                let xr = rr[--mr].offset + Wr;
                xr < or.stringsPosition + Wr && -1 === Vr && (Vr = 0), xr > or.position + Wr ? Vr >= 0 && (Vr += 6) : (Vr >= 0 && (CW.setUint32(or.position + Wr, CW.getUint32(or.position + Wr) + Vr), Vr = -1), or = or.previous, mr++)
              }
              Vr >= 0 && or && CW.setUint32(or.position + Wr, CW.getUint32(or.position + Wr) + Vr), wW += 6 * rr.length, wW > AW && Fr(wW), Zr.offset = wW;
              let dr = function(rr, Wr) {
                let or, mr = 6 * Wr.length,
                  xr = rr.length - mr;
                for (; or = Wr.pop();) {
                  let Wr = or.offset,
                    Vr = or.id;
                  rr.copyWithin(Wr + mr, Wr, xr), mr -= 6;
                  let Zr = Wr + mr;
                  rr[Zr++] = 214, rr[Zr++] = 105, rr[Zr++] = Vr >> 24, rr[Zr++] = Vr >> 16 & 255, rr[Zr++] = Vr >> 8 & 255, rr[Zr++] = 255 & Vr, xr = Wr
                }
                return rr
              }(FW.subarray(Wr, wW), rr);
              return xr = null, dr
            }
            return Zr.offset = wW, Vr & yW ? (FW.start = Wr, FW.end = wW, FW) : FW.subarray(Wr, wW)
          } catch (mo) {
            throw Rr = mo, mo
          } finally {
            if (mr && (zr(), or && Zr.saveStructures)) {
              let or = mr.sharedLength || 0,
                xr = FW.subarray(Wr, wW),
                dr = vW(mr, Zr);
              if (!Rr) return !1 === Zr.saveStructures(dr, dr.isCompatible) ? Zr.pack(rr, Vr) : (Zr.lastNamedStructuresLength = or, FW.length > 1073741824 && (FW = null), xr)
            }
            FW.length > 1073741824 && (FW = null), Vr & iW && (wW = Wr)
          }
        };
        const zr = () => {
            Ur < 10 && Ur++;
            let rr = mr.sharedLength || 0;
            if (mr.length > rr && !dr && (mr.length = rr), Nr > 1e4) mr.transitions = null, Ur = 0, Nr = 0, Br.length > 0 && (Br = []);
            else if (Br.length > 0 && !dr) {
              for (let rr = 0, Wr = Br.length; rr < Wr; rr++) Br[rr][hW] = 0;
              Br = []
            }
          },
          Dr = rr => {
            var Wr = rr.length;
            Wr < 16 ? FW[wW++] = 144 | Wr : Wr < 65536 ? (FW[wW++] = 220, FW[wW++] = Wr >> 8, FW[wW++] = 255 & Wr) : (FW[wW++] = 221, CW.setUint32(wW, Wr), wW += 4);
            for (let or = 0; or < Wr; or++) pr(rr[or])
          },
          pr = rr => {
            wW > AW && (FW = Fr(wW));
            var or, mr = typeof rr;
            if ("string" === mr) {
              let mr, xr = rr.length;
              if (OW && xr >= 4 && xr < 4096) {
                if ((OW.size += xr) > 21760) {
                  let rr, or, mr = (OW[0] ? 3 * OW[0].length + OW[1].length : 0) + 10;
                  wW + mr > AW && (FW = Fr(wW + mr)), OW.position ? (or = OW, FW[wW] = 200, wW += 3, FW[wW++] = 98, rr = wW - Wr, wW += 4, eW(Wr, pr, 0), CW.setUint16(rr + Wr - 3, wW - Wr - rr)) : (FW[wW++] = 214, FW[wW++] = 98, rr = wW - Wr, wW += 4), OW = ["", ""], OW.previous = or, OW.size = 0, OW.position = rr
                }
                let or = kW.test(rr);
                return OW[or ? 0 : 1] += rr, FW[wW++] = 193, void pr(or ? -xr : xr)
              }
              mr = xr < 32 ? 1 : xr < 256 ? 2 : xr < 65536 ? 3 : 5;
              let Zr = 3 * xr;
              if (wW + Zr > AW && (FW = Fr(wW + Zr)), xr < 64 || !Vr) {
                let Wr, Vr, Zr, dr = wW + mr;
                for (Wr = 0; Wr < xr; Wr++) Vr = rr.charCodeAt(Wr), Vr < 128 ? FW[dr++] = Vr : Vr < 2048 ? (FW[dr++] = Vr >> 6 | 192, FW[dr++] = 63 & Vr | 128) : 55296 === (64512 & Vr) && 56320 === (64512 & (Zr = rr.charCodeAt(Wr + 1))) ? (Vr = 65536 + ((1023 & Vr) << 10) + (1023 & Zr), Wr++, FW[dr++] = Vr >> 18 | 240, FW[dr++] = Vr >> 12 & 63 | 128, FW[dr++] = Vr >> 6 & 63 | 128, FW[dr++] = 63 & Vr | 128) : (FW[dr++] = Vr >> 12 | 224, FW[dr++] = Vr >> 6 & 63 | 128, FW[dr++] = 63 & Vr | 128);
                or = dr - wW - mr
              } else or = Vr(rr, wW + mr);
              or < 32 ? FW[wW++] = 160 | or : or < 256 ? (mr < 2 && FW.copyWithin(wW + 2, wW + 1, wW + 1 + or), FW[wW++] = 217, FW[wW++] = or) : or < 65536 ? (mr < 3 && FW.copyWithin(wW + 3, wW + 2, wW + 2 + or), FW[wW++] = 218, FW[wW++] = or >> 8, FW[wW++] = 255 & or) : (mr < 5 && FW.copyWithin(wW + 5, wW + 3, wW + 3 + or), FW[wW++] = 219, CW.setUint32(wW, or), wW += 4), wW += or
            } else if ("number" === mr)
              if (rr >>> 0 === rr) rr < 32 || rr < 128 && !1 === this.useRecords || rr < 64 && !this.randomAccessStructure ? FW[wW++] = rr : rr < 256 ? (FW[wW++] = 204, FW[wW++] = rr) : rr < 65536 ? (FW[wW++] = 205, FW[wW++] = rr >> 8, FW[wW++] = 255 & rr) : (FW[wW++] = 206, CW.setUint32(wW, rr), wW += 4);
              else if ((rr | 0) === rr) rr >= -32 ? FW[wW++] = 256 + rr : rr >= -128 ? (FW[wW++] = 208, FW[wW++] = rr + 256) : rr >= -32768 ? (FW[wW++] = 209, CW.setInt16(wW, rr), wW += 2) : (FW[wW++] = 210, CW.setInt32(wW, rr), wW += 4);
            else {
              let Wr;
              if ((Wr = this.useFloat32) > 0 && rr < 4294967296 && rr >= -2147483648) {
                let or;
                if (FW[wW++] = 202, CW.setFloat32(wW, rr), Wr < 4 || ((or = rr * dW[(127 & FW[wW]) << 1 | FW[wW + 1] >> 7]) | 0) === or) return void(wW += 4);
                wW--
              }
              FW[wW++] = 203, CW.setFloat64(wW, rr), wW += 8
            } else if ("object" === mr || "function" === mr)
              if (rr) {
                if (xr) {
                  let or = xr.get(rr);
                  if (or) {
                    if (!or.id) {
                      let rr = xr.idsToInsert || (xr.idsToInsert = []);
                      or.id = rr.push(or)
                    }
                    return FW[wW++] = 214, FW[wW++] = 112, CW.setUint32(wW, or.id), void(wW += 4)
                  }
                  xr.set(rr, {
                    offset: wW - Wr
                  })
                }
                let Vr = rr.constructor;
                if (Vr === Object) Qr(rr);
                else if (Vr === Array) Dr(rr);
                else if (Vr === Map)
                  if (this.mapAsEmptyObject) FW[wW++] = 128;
                  else {
                    (or = rr.size) < 16 ? FW[wW++] = 128 | or : or < 65536 ? (FW[wW++] = 222, FW[wW++] = or >> 8, FW[wW++] = 255 & or) : (FW[wW++] = 223, CW.setUint32(wW, or), wW += 4);
                    for (let [Wr, or] of rr) pr(Wr), pr(or)
                  }
                else {
                  for (let Wr = 0, or = NW.length; Wr < or; Wr++) {
                    if (rr instanceof UW[Wr]) {
                      let or = NW[Wr];
                      if (or.write) {
                        or.type && (FW[wW++] = 212, FW[wW++] = or.type, FW[wW++] = 0);
                        let Wr = or.write.call(this, rr);
                        return void(Wr === rr ? Array.isArray(rr) ? Dr(rr) : Qr(rr) : pr(Wr))
                      }
                      let mr, xr = FW,
                        Vr = CW,
                        Zr = wW;
                      FW = null;
                      try {
                        mr = or.pack.call(this, rr, (rr => (FW = xr, xr = null, wW += rr, wW > AW && Fr(wW), {
                          target: FW,
                          targetView: CW,
                          position: wW - rr
                        })), pr)
                      } finally {
                        xr && (FW = xr, CW = Vr, wW = Zr, AW = FW.length - 10)
                      }
                      return void(mr && (mr.length + wW > AW && Fr(mr.length + wW), wW = tW(mr, FW, wW, or.type)))
                    }
                  }
                  if (Array.isArray(rr)) Dr(rr);
                  else {
                    if (rr.toJSON) {
                      const Wr = rr.toJSON();
                      if (Wr !== rr) return pr(Wr)
                    }
                    if ("function" === mr) return pr(this.writeFunction && this.writeFunction(rr));
                    Qr(rr)
                  }
                }
              } else FW[wW++] = 192;
            else if ("boolean" === mr) FW[wW++] = rr ? 195 : 194;
            else if ("bigint" === mr) {
              if (rr < BigInt(1) << BigInt(63) && rr >= -(BigInt(1) << BigInt(63))) FW[wW++] = 211, CW.setBigInt64(wW, rr);
              else if (rr < BigInt(1) << BigInt(64) && rr > 0) FW[wW++] = 207, CW.setBigUint64(wW, rr);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return pr(rr.toString());
                  if (this.useBigIntExtension && rr < BigInt(2) ** BigInt(1023) && rr > -(BigInt(2) ** BigInt(1023))) {
                    FW[wW++] = 199, wW++, FW[wW++] = 66;
                    let Wr, or = [];
                    do {
                      let mr = rr & BigInt(255);
                      Wr = (mr & BigInt(128)) === (rr < BigInt(0) ? BigInt(128) : BigInt(0)), or.push(mr), rr >>= BigInt(8)
                    } while (rr !== BigInt(0) && rr !== BigInt(-1) || !Wr);
                    FW[wW - 2] = or.length;
                    for (let rr = or.length; rr > 0;) FW[wW++] = Number(or[--rr]);
                    return
                  }
                  throw new RangeError(rr + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                FW[wW++] = 203, CW.setFloat64(wW, Number(rr))
              }
              wW += 8
            } else {
              if ("undefined" !== mr) throw new Error("Unknown type: " + mr);
              this.encodeUndefinedAsNil ? FW[wW++] = 192 : (FW[wW++] = 212, FW[wW++] = 0, FW[wW++] = 0)
            }
          },
          Kr = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? rr => {
            let Wr;
            if (this.skipValues) {
              Wr = [];
              for (let or in rr) "function" === typeof rr.hasOwnProperty && !rr.hasOwnProperty(or) || this.skipValues.includes(rr[or]) || Wr.push(or)
            } else Wr = Object.keys(rr);
            let or, mr = Wr.length;
            if (mr < 16 ? FW[wW++] = 128 | mr : mr < 65536 ? (FW[wW++] = 222, FW[wW++] = mr >> 8, FW[wW++] = 255 & mr) : (FW[wW++] = 223, CW.setUint32(wW, mr), wW += 4), this.coercibleKeyAsNumber)
              for (let xr = 0; xr < mr; xr++) {
                or = Wr[xr];
                let mr = Number(or);
                pr(isNaN(mr) ? or : mr), pr(rr[or])
              } else
                for (let xr = 0; xr < mr; xr++) pr(or = Wr[xr]), pr(rr[or])
          } : rr => {
            FW[wW++] = 222;
            let or = wW - Wr;
            wW += 2;
            let mr = 0;
            for (let Wr in rr)("function" !== typeof rr.hasOwnProperty || rr.hasOwnProperty(Wr)) && (pr(Wr), pr(rr[Wr]), mr++);
            if (mr > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            FW[or++ + Wr] = mr >> 8, FW[or + Wr] = 255 & mr
          },
          Lr = !1 === this.useRecords ? Kr : rr.progressiveRecords && !nr ? rr => {
            let or, xr, Vr = mr.transitions || (mr.transitions = Object.create(null)),
              Zr = wW++ - Wr;
            for (let dr in rr)
              if ("function" !== typeof rr.hasOwnProperty || rr.hasOwnProperty(dr)) {
                if (or = Vr[dr], or) Vr = or;
                else {
                  let Rr = Object.keys(rr),
                    gr = Vr;
                  Vr = mr.transitions;
                  let Xr = 0;
                  for (let rr = 0, Wr = Rr.length; rr < Wr; rr++) {
                    let Wr = Rr[rr];
                    or = Vr[Wr], or || (or = Vr[Wr] = Object.create(null), Xr++), Vr = or
                  }
                  Zr + Wr + 1 == wW ? (wW--, ar(Vr, Rr, Xr)) : Cr(Vr, Rr, Zr, Xr), xr = !0, Vr = gr[dr]
                }
                pr(rr[dr])
              } if (!xr) {
              let or = Vr[hW];
              or ? FW[Zr + Wr] = or : Cr(Vr, Object.keys(rr), Zr, 0)
            }
          } : rr => {
            let Wr, or = mr.transitions || (mr.transitions = Object.create(null)),
              xr = 0;
            for (let mr in rr)("function" !== typeof rr.hasOwnProperty || rr.hasOwnProperty(mr)) && (Wr = or[mr], Wr || (Wr = or[mr] = Object.create(null), xr++), or = Wr);
            let Vr = or[hW];
            Vr ? Vr >= 96 && nr ? (FW[wW++] = 96 + (31 & (Vr -= 96)), FW[wW++] = Vr >> 5) : FW[wW++] = Vr : ar(or, or.__keys__ || Object.keys(rr), xr);
            for (let mr in rr)("function" !== typeof rr.hasOwnProperty || rr.hasOwnProperty(mr)) && pr(rr[mr])
          },
          lr = "function" == typeof this.useRecords && this.useRecords,
          Qr = lr ? rr => {
            lr(rr) ? Lr(rr) : Kr(rr)
          } : Lr,
          Fr = rr => {
            let or;
            if (rr > 16777216) {
              if (rr - Wr > QW) throw new Error("Packed buffer would be larger than maximum buffer size");
              or = Math.min(QW, 4096 * Math.round(Math.max((rr - Wr) * (rr > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else or = 1 + (Math.max(rr - Wr << 2, FW.length - 1) >> 12) << 12;
            let mr = new LW(or);
            return CW = mr.dataView || (mr.dataView = new DataView(mr.buffer, 0, or)), rr = Math.min(rr, FW.length), FW.copy ? FW.copy(mr, 0, Wr, rr) : mr.set(FW.slice(Wr, rr)), wW -= Wr, Wr = 0, AW = mr.length - 10, FW = mr
          },
          ar = (rr, Wr, xr) => {
            let Vr = mr.nextId;
            Vr || (Vr = 64), Vr < Sr && this.shouldShareStructure && !this.shouldShareStructure(Wr) ? (Vr = mr.nextOwnId, Vr < Er || (Vr = Sr), mr.nextOwnId = Vr + 1) : (Vr >= Er && (Vr = Sr), mr.nextId = Vr + 1);
            let Zr = Wr.highByte = Vr >= 96 && nr ? Vr - 96 >> 5 : -1;
            rr[hW] = Vr, rr.__keys__ = Wr, mr[Vr - 64] = Wr, Vr < Sr ? (Wr.isShared = !0, mr.sharedLength = Vr - 63, or = !0, Zr >= 0 ? (FW[wW++] = 96 + (31 & Vr), FW[wW++] = Zr) : FW[wW++] = Vr) : (Zr >= 0 ? (FW[wW++] = 213, FW[wW++] = 114, FW[wW++] = 96 + (31 & Vr), FW[wW++] = Zr) : (FW[wW++] = 212, FW[wW++] = 114, FW[wW++] = Vr), xr && (Nr += Ur * xr), Br.length >= Xr && (Br.shift()[hW] = 0), Br.push(rr), pr(Wr))
          },
          Cr = (rr, or, mr, xr) => {
            let Vr = FW,
              Zr = wW,
              dr = AW,
              Rr = Wr;
            FW = aW, wW = 0, Wr = 0, FW || (aW = FW = new LW(8192)), AW = FW.length - 10, ar(rr, or, xr), aW = FW;
            let gr = wW;
            if (FW = Vr, wW = Zr, AW = dr, Wr = Rr, gr > 1) {
              let rr = wW + gr - 1;
              rr > AW && Fr(rr);
              let or = mr + Wr;
              FW.copyWithin(or + gr, or + 1, wW), FW.set(aW.slice(0, gr), or), wW = rr
            } else FW[mr + Wr] = aW[0]
          },
          Ar = rr => {
            let xr = fW(rr, FW, Wr, wW, mr, Fr, ((rr, Wr, mr) => {
              if (mr) return or = !0;
              wW = Wr;
              let xr = FW;
              return pr(rr), zr(), xr !== FW ? {
                position: wW,
                targetView: CW,
                target: FW
              } : wW
            }), this);
            if (0 === xr) return Qr(rr);
            wW = xr
          }
      }
      useBuffer(rr) {
        FW = rr, CW = FW.dataView || (FW.dataView = new DataView(FW.buffer, FW.byteOffset, FW.byteLength)), wW = 0
      }
      set position(rr) {
        wW = rr
      }
      get position() {
        return wW
      }
      set buffer(rr) {
        FW = rr
      }
      get buffer() {
        return FW
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function bW(rr, Wr, or, mr) {
      let xr = rr.byteLength;
      if (xr + 1 < 256) {
        var {
          target: Vr,
          position: Zr
        } = or(4 + xr);
        Vr[Zr++] = 199, Vr[Zr++] = xr + 1
      } else if (xr + 1 < 65536) {
        var {
          target: Vr,
          position: Zr
        } = or(5 + xr);
        Vr[Zr++] = 200, Vr[Zr++] = xr + 1 >> 8, Vr[Zr++] = xr + 1 & 255
      } else {
        var {
          target: Vr,
          position: Zr,
          targetView: dr
        } = or(7 + xr);
        Vr[Zr++] = 201, dr.setUint32(Zr, xr + 1), Zr += 4
      }
      Vr[Zr++] = 116, Vr[Zr++] = Wr, rr.buffer || (rr = new Uint8Array(rr)), Vr.set(new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength), Zr)
    }

    function GW(rr, Wr) {
      let or = rr.byteLength;
      var mr, xr;
      if (or < 256) {
        var {
          target: mr,
          position: xr
        } = Wr(or + 2);
        mr[xr++] = 196, mr[xr++] = or
      } else if (or < 65536) {
        var {
          target: mr,
          position: xr
        } = Wr(or + 3);
        mr[xr++] = 197, mr[xr++] = or >> 8, mr[xr++] = 255 & or
      } else {
        var {
          target: mr,
          position: xr,
          targetView: Vr
        } = Wr(or + 5);
        mr[xr++] = 198, Vr.setUint32(xr, or), xr += 4
      }
      mr.set(rr, xr)
    }

    function tW(rr, Wr, or, mr) {
      let xr = rr.length;
      switch (xr) {
        case 1:
          Wr[or++] = 212;
          break;
        case 2:
          Wr[or++] = 213;
          break;
        case 4:
          Wr[or++] = 214;
          break;
        case 8:
          Wr[or++] = 215;
          break;
        case 16:
          Wr[or++] = 216;
          break;
        default:
          xr < 256 ? (Wr[or++] = 199, Wr[or++] = xr) : xr < 65536 ? (Wr[or++] = 200, Wr[or++] = xr >> 8, Wr[or++] = 255 & xr) : (Wr[or++] = 201, Wr[or++] = xr >> 24, Wr[or++] = xr >> 16 & 255, Wr[or++] = xr >> 8 & 255, Wr[or++] = 255 & xr)
      }
      return Wr[or++] = mr, Wr.set(rr, or), or += xr
    }

    function eW(rr, Wr, or) {
      if (OW.length > 0) {
        CW.setUint32(OW.position + rr, wW + or - OW.position - rr), OW.stringsPosition = wW - rr;
        let mr = OW;
        OW = null, Wr(mr[0]), Wr(mr[1])
      }
    }

    function IW(rr) {
      if (rr.Class) {
        if (!rr.pack && !rr.write) throw new Error("Extension has no pack or write function");
        if (rr.pack && !rr.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        UW.unshift(rr.Class), NW.unshift(rr)
      }! function(rr) {
        rr.unpack ? Dr[rr.type] = rr.unpack : Dr[rr.type] = rr
      }(rr)
    }

    function vW(rr, Wr) {
      return rr.isCompatible = rr => {
        let or = !rr || (Wr.lastNamedStructuresLength || 0) === rr.length;
        return or || Wr._mergeStructures(rr), or
      }, rr
    }
    UW = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, Kr], NW = [{
      pack(rr, Wr, or) {
        let mr = rr.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === rr.getMilliseconds()) && mr >= 0 && mr < 4294967296) {
          let {
            target: rr,
            targetView: or,
            position: xr
          } = Wr(6);
          rr[xr++] = 214, rr[xr++] = 255, or.setUint32(xr, mr)
        } else if (mr > 0 && mr < 4294967296) {
          let {
            target: or,
            targetView: xr,
            position: Vr
          } = Wr(10);
          or[Vr++] = 215, or[Vr++] = 255, xr.setUint32(Vr, 4e6 * rr.getMilliseconds() + (mr / 1e3 / 4294967296 | 0)), xr.setUint32(Vr + 4, mr)
        } else if (isNaN(mr)) {
          if (this.onInvalidDate) return Wr(0), or(this.onInvalidDate());
          let {
            target: rr,
            targetView: mr,
            position: xr
          } = Wr(3);
          rr[xr++] = 212, rr[xr++] = 255, rr[xr++] = 255
        } else {
          let {
            target: or,
            targetView: xr,
            position: Vr
          } = Wr(15);
          or[Vr++] = 199, or[Vr++] = 12, or[Vr++] = 255, xr.setUint32(Vr, 1e6 * rr.getMilliseconds()), xr.setBigInt64(Vr + 4, BigInt(Math.floor(mr)))
        }
      }
    }, {
      pack(rr, Wr, or) {
        if (this.setAsEmptyObject) return Wr(0), or({});
        let mr = Array.from(rr),
          {
            target: xr,
            position: Vr
          } = Wr(this.moreTypes ? 3 : 0);
        this.moreTypes && (xr[Vr++] = 212, xr[Vr++] = 115, xr[Vr++] = 0), or(mr)
      }
    }, {
      pack(rr, Wr, or) {
        let {
          target: mr,
          position: xr
        } = Wr(this.moreTypes ? 3 : 0);
        this.moreTypes && (mr[xr++] = 212, mr[xr++] = 101, mr[xr++] = 0), or([rr.name, rr.message, rr.cause])
      }
    }, {
      pack(rr, Wr, or) {
        let {
          target: mr,
          position: xr
        } = Wr(this.moreTypes ? 3 : 0);
        this.moreTypes && (mr[xr++] = 212, mr[xr++] = 120, mr[xr++] = 0), or([rr.source, rr.flags])
      }
    }, {
      pack(rr, Wr) {
        this.moreTypes ? bW(rr, 16, Wr) : GW(KW ? Buffer.from(rr) : new Uint8Array(rr), Wr)
      }
    }, {
      pack(rr, Wr) {
        let or = rr.constructor;
        or !== lW && this.moreTypes ? bW(rr, oW.indexOf(or.name), Wr) : GW(rr, Wr)
      }
    }, {
      pack(rr, Wr) {
        let {
          target: or,
          position: mr
        } = Wr(1);
        or[mr] = 193
      }
    }];
    let MW = new cW({
      useRecords: !1
    });
    const JW = MW.pack,
      qW = MW.pack,
      HW = cW,
      {
        NEVER: uW,
        ALWAYS: TW,
        DECIMAL_ROUND: YW,
        DECIMAL_FIT: sW
      } = EW,
      yW = 512,
      iW = 1024,
      PW = 2048;
    const jW = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!rr || "object" !== typeof rr) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const or = new Ar(Wr);
        let mr;
        const xr = rr => {
          let Wr;
          mr && (rr = Buffer.concat([mr, rr]), mr = void 0);
          try {
            Wr = or.unpackMultiple(rr)
          } catch (xr) {
            if (!xr.incomplete) throw xr;
            mr = rr.slice(xr.lastPosition), Wr = xr.values
          }
          return Wr
        };
        return "function" === typeof rr[Symbol.iterator] ? function*() {
          for (const Wr of rr) yield* xr(Wr)
        }() : "function" === typeof rr[Symbol.asyncIterator] ? async function*() {
          for await (const Wr of rr) yield* xr(Wr)
        }(): void 0
      },
      ro = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (rr && "object" === typeof rr) {
          if ("function" === typeof rr[Symbol.iterator]) return function*(rr, Wr) {
            const or = new cW(Wr);
            for (const mr of rr) yield or.pack(mr)
          }(rr, Wr);
          if ("function" === typeof rr.then || "function" === typeof rr[Symbol.asyncIterator]) return async function*(rr, Wr) {
            const or = new cW(Wr);
            for await (const mr of rr) yield or.pack(mr)
          }(rr, Wr);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Wo = !1,
      oo = !0
  },
  11746: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      $changes: () => Nr,
      $childType: () => Ur,
      $decoder: () => Xr,
      $deleteByIndex: () => Er,
      $encoder: () => gr,
      $filter: () => nr,
      $getByIndex: () => Sr,
      $numFields: () => Cr,
      $refId: () => dr,
      $track: () => Rr,
      $values: () => Lr,
      ArraySchema: () => xm,
      Callbacks: () => Vx,
      ChangeTree: () => ko,
      CollectionSchema: () => dm,
      Decoder: () => im,
      Encoder: () => Tm,
      FieldBuilder: () => Xm,
      MapSchema: () => Zm,
      Metadata: () => YW,
      OPERATION: () => xr,
      Reflection: () => Wx,
      ReflectionField: () => jm,
      ReflectionType: () => rx,
      Root: () => hm,
      Schema: () => Om,
      SetSchema: () => Rm,
      StateCallbackStrategy: () => xx,
      StateView: () => em,
      StreamSchema: () => gm,
      TypeContext: () => vW,
      createPool: () => dx,
      decode: () => pW,
      decodeKeyValueOperation: () => Po,
      decodeSchemaOperation: () => io,
      defineCustomTypes: () => QW,
      defineTypes: () => Am,
      deprecated: () => am,
      dumpChanges: () => wm,
      encode: () => WW,
      encodeArray: () => vo,
      encodeIndexedEntry: () => eo,
      encodeKeyValueOperation: () => Io,
      encodeMapEntry: () => to,
      encodeSchemaOperation: () => Go,
      pS: () => zm,
      fullStateOnly: () => Lm,
      getDecoderStateCallbacks: () => ox,
      getEncodeDescriptor: () => ro,
      getRawChangesCallback: () => mx,
      isBuilder: () => nm,
      patchOnly: () => Km,
      registerType: () => lW,
      schema: () => fm,
      t: () => Nm,
      type: () => lm,
      unreliable: () => pm,
      view: () => Dm
    });
    const mr = 255;
    var xr;

    function Vr(rr) {
      Object.defineProperty(rr, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(rr) {
      rr[rr.ADD = 128] = "ADD", rr[rr.REPLACE = 0] = "REPLACE", rr[rr.DELETE = 64] = "DELETE", rr[rr.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", rr[rr.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", rr[rr.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", rr[rr.CLEAR = 10] = "CLEAR", rr[rr.REVERSE = 15] = "REVERSE", rr[rr.MOVE = 32] = "MOVE", rr[rr.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", rr[rr.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(xr || (xr = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const Zr = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const rr = "colyseus.symbolRegistry",
        Wr = Zr[rr] || (Zr[rr] = Object.create(null));
      Symbol.for = function(rr) {
        return Wr[rr] || (Wr[rr] = Symbol(rr))
      }, Symbol.keyFor = function(rr) {
        for (const or in Wr)
          if (Wr[or] === rr) return or
      }
    }
    const dr = Symbol.for("$refId"),
      Rr = "~track",
      gr = "~encoder",
      Xr = "~decoder",
      nr = "~filter",
      Sr = "~getByIndex",
      Er = "~deleteByIndex",
      Br = "~resyncPrune",
      Nr = Symbol.for("$changes"),
      Ur = Symbol.for("$childType"),
      zr = Symbol.for("$proxyTarget"),
      Dr = "~onEncodeEnd",
      pr = "~reset",
      Kr = "~onDecodeEnd",
      Lr = Symbol.for("$values"),
      lr = "~builder",
      Qr = "~descriptors",
      Fr = "~__encodeDescriptor",
      ar = "~encoders",
      Cr = "~__numFields",
      Ar = "~__refTypeFieldIndexes",
      fr = "~__viewFieldIndexes",
      wr = "$__fieldIndexesByViewTag",
      Or = "~__unreliableFieldIndexes",
      kr = "~__patchOnlyFieldIndexes",
      hr = "~__fullSyncSkipIndexes",
      cr = "~__fullStateOnlyFieldIndexes",
      br = "~__streamFieldIndexes",
      Gr = "~__streamPriorities";
    let tr;
    try {
      tr = new TextEncoder
    } catch (Rx) {}
    const er = new ArrayBuffer(8),
      Ir = new Int32Array(er),
      vr = new Float32Array(er),
      Mr = new Float64Array(er),
      Jr = new BigInt64Array(er),
      qr = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(rr, Wr) {
        for (var or = 0, mr = 0, xr = 0, Vr = rr.length; xr < Vr; xr++)(or = rr.charCodeAt(xr)) < 128 ? mr += 1 : or < 2048 ? mr += 2 : or < 55296 || or >= 57344 ? mr += 3 : (xr++, mr += 4);
        return mr
      };

    function Hr(rr, Wr, or) {
      for (var mr = 0, xr = 0, Vr = Wr.length; xr < Vr; xr++)(mr = Wr.charCodeAt(xr)) < 128 ? rr[or.offset++] = mr : mr < 2048 ? (rr[or.offset] = 192 | mr >> 6, rr[or.offset + 1] = 128 | 63 & mr, or.offset += 2) : mr < 55296 || mr >= 57344 ? (rr[or.offset] = 224 | mr >> 12, rr[or.offset + 1] = 128 | mr >> 6 & 63, rr[or.offset + 2] = 128 | 63 & mr, or.offset += 3) : (xr++, mr = 65536 + ((1023 & mr) << 10 | 1023 & Wr.charCodeAt(xr)), rr[or.offset] = 240 | mr >> 18, rr[or.offset + 1] = 128 | mr >> 12 & 63, rr[or.offset + 2] = 128 | mr >> 6 & 63, rr[or.offset + 3] = 128 | 63 & mr, or.offset += 4)
    }

    function ur(rr, Wr, or) {
      rr[or.offset++] = 255 & Wr
    }

    function Tr(rr, Wr, or) {
      rr[or.offset++] = 255 & Wr, rr[or.offset++] = Wr >> 8 & 255
    }

    function Yr(rr, Wr, or) {
      rr[or.offset++] = 255 & Wr, rr[or.offset++] = Wr >> 8 & 255
    }

    function sr(rr, Wr, or) {
      rr[or.offset++] = 255 & Wr, rr[or.offset++] = Wr >> 8 & 255, rr[or.offset++] = Wr >> 16 & 255, rr[or.offset++] = Wr >> 24 & 255
    }

    function yr(rr, Wr, or) {
      const mr = Wr >> 24,
        xr = Wr >> 16,
        Vr = Wr >> 8,
        Zr = Wr;
      rr[or.offset++] = 255 & Zr, rr[or.offset++] = 255 & Vr, rr[or.offset++] = 255 & xr, rr[or.offset++] = 255 & mr
    }

    function ir(rr, Wr, or) {
      const mr = Math.floor(Wr / Math.pow(2, 32));
      yr(rr, Wr >>> 0, or), yr(rr, mr, or)
    }

    function Pr(rr, Wr, or) {
      const mr = Wr / Math.pow(2, 32) | 0;
      yr(rr, Wr >>> 0, or), yr(rr, mr, or)
    }

    function jr(rr, Wr, or) {
      vr[0] = Wr, sr(rr, Ir[0], or)
    }

    function rW(rr, Wr, or) {
      Mr[0] = Wr, sr(rr, Ir[0], or), sr(rr, Ir[1], or)
    }
    const WW = {
        int8: ur,
        uint8: function(rr, Wr, or) {
          rr[or.offset++] = 255 & Wr
        },
        int16: Tr,
        uint16: Yr,
        int32: sr,
        uint32: yr,
        int64: ir,
        uint64: Pr,
        bigint64: function(rr, Wr, or) {
          Jr[0] = BigInt.asIntN(64, Wr), sr(rr, Ir[0], or), sr(rr, Ir[1], or)
        },
        biguint64: function(rr, Wr, or) {
          Jr[0] = BigInt.asIntN(64, Wr), sr(rr, Ir[0], or), sr(rr, Ir[1], or)
        },
        float32: jr,
        float64: rW,
        boolean: function(rr, Wr, or) {
          rr[or.offset++] = Wr ? 1 : 0
        },
        string: function(rr, Wr, or) {
          Wr || (Wr = "");
          let mr = qr(Wr, "utf8"),
            xr = 0;
          if (mr < 32) rr[or.offset++] = 160 | mr, xr = 1;
          else if (mr < 256) rr[or.offset++] = 217, rr[or.offset++] = mr, xr = 2;
          else if (mr < 65536) rr[or.offset++] = 218, Yr(rr, mr, or), xr = 3;
          else {
            if (!(mr < 4294967296)) throw new Error("String too long");
            rr[or.offset++] = 219, yr(rr, mr, or), xr = 5
          }
          return Hr(rr, Wr, or), xr + mr
        },
        number: function rr(Wr, or, mr) {
          return isNaN(or) ? rr(Wr, 0, mr) : isFinite(or) ? or !== (0 | or) ? Math.abs(or) <= 34028235e31 && (vr[0] = or, Math.abs(Math.abs(vr[0]) - Math.abs(or)) < 1e-4) ? (Wr[mr.offset++] = 202, jr(Wr, or, mr), 5) : (Wr[mr.offset++] = 203, rW(Wr, or, mr), 9) : or >= 0 ? or < 128 ? (Wr[mr.offset++] = 255 & or, 1) : or < 256 ? (Wr[mr.offset++] = 204, Wr[mr.offset++] = 255 & or, 2) : or < 65536 ? (Wr[mr.offset++] = 205, Yr(Wr, or, mr), 3) : or < 4294967296 ? (Wr[mr.offset++] = 206, yr(Wr, or, mr), 5) : (Wr[mr.offset++] = 207, Pr(Wr, or, mr), 9) : or >= -32 ? (Wr[mr.offset++] = 224 | or + 32, 1) : or >= -128 ? (Wr[mr.offset++] = 208, ur(Wr, or, mr), 2) : or >= -32768 ? (Wr[mr.offset++] = 209, Tr(Wr, or, mr), 3) : or >= -2147483648 ? (Wr[mr.offset++] = 210, sr(Wr, or, mr), 5) : (Wr[mr.offset++] = 211, ir(Wr, or, mr), 9) : rr(Wr, or > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, mr)
        },
        utf8Write: Hr,
        utf8Length: qr
      },
      oW = new ArrayBuffer(8),
      mW = new Int32Array(oW),
      xW = new Float32Array(oW),
      VW = new Float64Array(oW),
      ZW = new BigUint64Array(oW),
      dW = new BigInt64Array(oW);

    function RW(rr, Wr, or) {
      or > rr.length - Wr.offset && (or = rr.length - Wr.offset);
      for (var mr = "", xr = 0, Vr = Wr.offset, Zr = Wr.offset + or; Vr < Zr; Vr++) {
        var dr = rr[Vr];
        if (0 !== (128 & dr))
          if (192 !== (224 & dr))
            if (224 !== (240 & dr)) {
              if (240 !== (248 & dr)) {
                console.error("decode.utf8Read(): Invalid byte " + dr + " at offset " + Vr + ". Skip to end of string: " + (Wr.offset + or));
                break
              }(xr = (7 & dr) << 18 | (63 & rr[++Vr]) << 12 | (63 & rr[++Vr]) << 6 | 63 & rr[++Vr]) >= 65536 ? (xr -= 65536, mr += String.fromCharCode(55296 + (xr >>> 10), 56320 + (1023 & xr))) : mr += String.fromCharCode(xr)
            } else mr += String.fromCharCode((15 & dr) << 12 | (63 & rr[++Vr]) << 6 | 63 & rr[++Vr]);
        else mr += String.fromCharCode((31 & dr) << 6 | 63 & rr[++Vr]);
        else mr += String.fromCharCode(dr)
      }
      return Wr.offset += or, mr
    }

    function gW(rr, Wr) {
      return XW(rr, Wr) << 24 >> 24
    }

    function XW(rr, Wr) {
      return rr[Wr.offset++]
    }

    function nW(rr, Wr) {
      return SW(rr, Wr) << 16 >> 16
    }

    function SW(rr, Wr) {
      return rr[Wr.offset++] | rr[Wr.offset++] << 8
    }

    function EW(rr, Wr) {
      return rr[Wr.offset++] | rr[Wr.offset++] << 8 | rr[Wr.offset++] << 16 | rr[Wr.offset++] << 24
    }

    function BW(rr, Wr) {
      return EW(rr, Wr) >>> 0
    }

    function NW(rr, Wr) {
      return mW[0] = EW(rr, Wr), xW[0]
    }

    function UW(rr, Wr) {
      return mW[0] = EW(rr, Wr), mW[1] = EW(rr, Wr), VW[0]
    }

    function zW(rr, Wr) {
      const or = BW(rr, Wr);
      return EW(rr, Wr) * Math.pow(2, 32) + or
    }

    function DW(rr, Wr) {
      const or = BW(rr, Wr);
      return BW(rr, Wr) * Math.pow(2, 32) + or
    }
    const pW = {
        utf8Read: RW,
        int8: gW,
        uint8: XW,
        int16: nW,
        uint16: SW,
        int32: EW,
        uint32: BW,
        float32: NW,
        float64: UW,
        int64: zW,
        uint64: DW,
        bigint64: function(rr, Wr) {
          return mW[0] = EW(rr, Wr), mW[1] = EW(rr, Wr), dW[0]
        },
        biguint64: function(rr, Wr) {
          return mW[0] = EW(rr, Wr), mW[1] = EW(rr, Wr), ZW[0]
        },
        boolean: function(rr, Wr) {
          return XW(rr, Wr) > 0
        },
        string: function(rr, Wr) {
          const or = rr[Wr.offset++];
          let mr;
          return or < 192 ? mr = 31 & or : 217 === or ? mr = XW(rr, Wr) : 218 === or ? mr = SW(rr, Wr) : 219 === or && (mr = BW(rr, Wr)), RW(rr, Wr, mr)
        },
        number: function(rr, Wr) {
          const or = rr[Wr.offset++];
          return or < 128 ? or : 202 === or ? NW(rr, Wr) : 203 === or ? UW(rr, Wr) : 204 === or ? XW(rr, Wr) : 205 === or ? SW(rr, Wr) : 206 === or ? BW(rr, Wr) : 207 === or ? DW(rr, Wr) : 208 === or ? gW(rr, Wr) : 209 === or ? nW(rr, Wr) : 210 === or ? EW(rr, Wr) : 211 === or ? zW(rr, Wr) : or > 223 ? -1 * (255 - or + 1) : void 0
        },
        stringCheck: function(rr, Wr) {
          const or = rr[Wr.offset];
          return or < 192 && or > 160 || 217 === or || 218 === or || 219 === or
        }
      },
      KW = {},
      LW = new Map;

    function lW(rr, Wr) {
      Wr.constructor && (Object.prototype.hasOwnProperty.call(Wr, "constructor") && null == Wr.constructor[Symbol.metadata] && Vr(Wr.constructor), LW.set(Wr.constructor, rr), KW[rr] = Wr), Wr.encode && (WW[rr] = Wr.encode), Wr.decode && (pW[rr] = Wr.decode)
    }

    function QW(rr) {
      for (const Wr in rr) lW(Wr, rr[Wr]);
      return rr => lm(rr)
    }
    const FW = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function aW() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function CW(rr) {
      return rr._stream ??= aW()
    }

    function AW(rr, Wr, or) {
      0 === Wr.activeViews.size && CW(rr).broadcastPending.add(or)
    }

    function fW(rr, Wr, or, mr) {
      const Vr = rr._stream;
      if (void 0 === Vr) return !0;
      let Zr = !1;
      return Vr.broadcastPending.delete(mr) ? Zr = !0 : Vr.sentBroadcast.delete(mr) && Vr.broadcastDeletes.add(mr), Wr.forEachActiveView((rr => {
        const Wr = Vr.pendingByView.get(rr.id);
        if (Wr?.has(mr)) return Wr.delete(mr), void(Zr = !0);
        const dr = Vr.sentByView.get(rr.id);
        if (dr?.has(mr)) {
          dr.delete(mr);
          let Wr = rr.changes.get(or);
          void 0 === Wr && (Wr = new Map, rr.changes.set(or, Wr)), Wr.set(mr, xr.DELETE)
        }
      })), Zr
    }

    function wW(rr, Wr) {
      const or = rr._stream?.pendingByView;
      if (void 0 === or) return !1;
      for (const [mr, xr] of or)
        if (xr.size > 0 && void 0 !== Wr.activeViews.get(mr)?.deref()) return !0;
      return !1
    }

    function OW(rr) {
      const Wr = rr._stream;
      return void 0 !== Wr && (Wr.broadcastPending.size > 0 || Wr.broadcastDeletes.size > 0)
    }

    function kW(rr, Wr, or) {
      const mr = CW(rr);
      let xr = mr.pendingByView.get(Wr);
      void 0 === xr && (xr = new Set, mr.pendingByView.set(Wr, xr)), xr.add(or)
    }

    function hW(rr, Wr) {
      const or = rr._stream;
      void 0 !== or && (or.pendingByView.delete(Wr), or.sentByView.delete(Wr), or.priorityByView?.delete(Wr))
    }
    const cW = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function bW(rr) {
      if (null == rr || "object" !== typeof rr) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Wr,
        max: or
      } = rr;
      if ("number" !== typeof Wr || "number" !== typeof or || !(or > Wr) || !Number.isFinite(Wr) || !Number.isFinite(or)) throw new Error(`t.quantized(): require finite min < max (got min=${Wr}, max=${or}).`);
      const mr = rr.bits ?? 16;
      if (8 !== mr && 16 !== mr && 32 !== mr) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${mr}).`);
      const xr = rr.mode ?? "clamp";
      if ("clamp" !== xr && "wrap" !== xr) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(xr)}).`);
      const Vr = "wrap" === xr,
        Zr = Math.pow(2, mr);
      return {
        min: Wr,
        max: or,
        bits: mr,
        wrap: Vr,
        wire: cW[mr],
        range: or - Wr,
        span: Vr ? Zr : Wr === -or ? Zr - 2 : Zr - 1
      }
    }

    function GW(rr) {
      return null !== rr && "object" === typeof rr && void 0 !== rr.quantized
    }

    function tW(rr, Wr) {
      if (rr.wrap) {
        if (!Number.isFinite(Wr)) return 0;
        const or = rr.range;
        let mr = (Wr - rr.min) % or;
        mr < 0 && (mr += or);
        const xr = rr.span;
        return Math.floor(mr / or * xr + .5) % xr
      }
      if (Wr !== Wr) return 0;
      const or = Wr < rr.min ? rr.min : Wr > rr.max ? rr.max : Wr;
      return Math.floor((or - rr.min) / rr.range * rr.span + .5)
    }

    function eW(rr, Wr) {
      return rr.min + Wr / rr.span * rr.range
    }

    function IW(rr) {
      const Wr = WW[rr.wire];
      return (or, mr, xr) => Wr(or, tW(rr, mr), xr)
    }
    class vW {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(rr) {
        const Wr = Object.getPrototypeOf(rr);
        if (Wr !== Om) {
          let or = vW.inheritedTypes.get(Wr);
          or || (or = new Set, vW.inheritedTypes.set(Wr, or)), or.add(rr)
        }
      }
      static cache(rr) {
        let Wr = vW.cachedContexts.get(rr);
        return Wr || (Wr = new vW(rr), vW.cachedContexts.set(rr, Wr)), Wr
      }
      constructor(rr) {
        rr && this.discoverTypes(rr)
      }
      has(rr) {
        return this.schemas.has(rr)
      }
      get(rr) {
        return this.types[rr]
      }
      add(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(rr) && (this.types[Wr] = rr, null == rr[Symbol.metadata] && YW.initialize(rr), this.schemas.set(rr, Wr), !0)
      }
      getTypeId(rr) {
        return this.schemas.get(rr)
      }
      discoverTypes(rr) {
        if (!this.add(rr)) return;
        vW.inheritedTypes.get(rr)?.forEach((rr => {
          this.discoverTypes(rr)
        }));
        let Wr = rr;
        for (;
          (Wr = Object.getPrototypeOf(Wr)) && Wr !== Om && Wr !== Function.prototype;) this.discoverTypes(Wr);
        const or = rr[Symbol.metadata];
        (or[fr] || or[br]) && (this.hasFilters = !0);
        for (const mr in or) {
          const rr = or[mr].type;
          if ("string" !== typeof rr && !GW(rr))
            if ("function" === typeof rr) this.discoverTypes(rr);
            else {
              const Wr = Object.values(rr)[0];
              if ("string" === typeof Wr) continue;
              this.discoverTypes(Wr)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function MW(rr) {
      const Wr = qW(rr);
      return Wr ? {
        complexTypeKlass: KW[Wr],
        childType: rr[Wr]
      } : {
        complexTypeKlass: !1,
        childType: rr
      }
    }

    function JW(rr, Wr) {
      const or = HW(rr),
        mr = qW(or),
        xr = mr && qW(or[mr]);
      if (xr) throw new Error(`${Wr?`${Wr}: `:""}@colyseus/schema: nested collections are not supported ("${mr}" of "${xr}"). Collections can only hold primitive types or Schema classes, wrap the inner ${xr} in a Schema class.`);
      return or
    }

    function qW(rr) {
      return "object" === typeof rr && null !== rr ? Object.keys(rr).find((rr => void 0 !== KW[rr])) : void 0
    }

    function HW(rr) {
      if ("object" !== typeof rr || null === rr) return rr;
      if (Array.isArray(rr)) return {
        array: HW(rr[0])
      };
      const Wr = function(rr) {
        const Wr = Object.keys(rr),
          or = Wr.filter((rr => /\d+/.test(rr)));
        if (or.length > 0 && or.length === Wr.length / 2 && rr[rr[or[0]]] == or[0]) return "number";
        if (Wr.length > 0 && Wr.every((Wr => rr[Wr] === Wr))) return "string"
      }(rr);
      if (Wr) return Wr;
      if (GW(rr)) return "string" === typeof rr.quantized.wire ? rr : {
        quantized: bW(rr.quantized)
      };
      if (void 0 !== rr.type) return HW(rr.type);
      const or = qW(rr);
      return or && (rr[or] = HW(rr[or])), rr
    }
    const uW = [Ar, Or, kr, hr, cr, br, ar];

    function TW(rr, Wr, or) {
      rr[Wr] || Object.defineProperty(rr, Wr, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), rr[Wr].push(or)
    }
    const YW = {
        addField(rr, Wr, or, mr, xr) {
          if (Wr >= 63) throw new Error(`Can't define field '${or}'.\nSchema instances may only have up to 63 fields.`);
          rr[Wr] = Object.assign(rr[Wr] || {}, {
            type: mr,
            index: Wr,
            name: or
          }), Object.defineProperty(rr, Qr, {
            value: rr[Qr] || {},
            enumerable: !1,
            configurable: !0
          }), rr[Qr][or] = xr || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(rr, Cr, {
            value: Wr,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(rr, or, {
            value: Wr,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof rr[Wr].type || GW(rr[Wr].type) || (void 0 === rr[Ar] && Object.defineProperty(rr, Ar, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), rr[Ar].push(Wr));
          const Vr = rr[Wr].type;
          if (Vr && "object" === typeof Vr && void 0 !== Vr.stream) {
            if (void 0 !== Vr.array) throw new Error(FW);
            rr[Wr].stream = !0, rr[br] || Object.defineProperty(rr, br, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), rr[br].includes(Wr) || rr[br].push(Wr);
            const xr = mr?.priority;
            "function" === typeof xr && YW.setStreamPriority(rr, or, xr)
          }
        },
        setTag(rr, Wr, or) {
          const mr = rr[Wr];
          if (rr[mr].tag = or, rr[fr] || (Object.defineProperty(rr, fr, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(rr, wr, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), rr[fr].push(mr), or < 0) rr[wr][or] || (rr[wr][or] = []), rr[wr][or].push(mr);
          else
            for (let xr = or; xr > 0; xr &= xr - 1) {
              const Wr = xr & -xr;
              rr[wr][Wr] || (rr[wr][Wr] = []), rr[wr][Wr].push(mr)
            }
        },
        setUnreliable(rr, Wr) {
          const or = rr[Wr];
          if ("string" !== typeof rr[or].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Wr}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          rr[or].unreliable = !0, rr[Or] || Object.defineProperty(rr, Or, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), rr[Or].push(or)
        },
        setPatchOnly(rr, Wr) {
          const or = rr[Wr];
          if (rr[or].fullStateOnly) throw new Error(`field "${Wr}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          rr[or].patchOnly = !0, TW(rr, kr, or), TW(rr, hr, or)
        },
        setDeprecated(rr, Wr) {
          const or = rr[Wr];
          rr[or].deprecated = !0, TW(rr, hr, or), Object.defineProperty(rr, or, {
            value: rr[or],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(rr, Wr) {
          const or = rr[Wr];
          if (rr[or].patchOnly) throw new Error(`field "${Wr}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          rr[or].fullStateOnly = !0, TW(rr, cr, or)
        },
        setStream(rr, Wr) {
          const or = rr[Wr];
          rr[or].stream = !0, rr[br] || Object.defineProperty(rr, br, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), rr[br].push(or)
        },
        setStreamPriority(rr, Wr, or) {
          const mr = rr[Wr];
          rr[Gr] || Object.defineProperty(rr, Gr, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), rr[Gr][mr] = or
        },
        getStreamPriority: (rr, Wr) => rr?.[Gr]?.[Wr],
        defineField(rr, Wr, or, mr, xr) {
          const Vr = JW(xr, `${rr.name}.${mr}`),
            {
              complexTypeKlass: Zr,
              childType: dr
            } = MW(Vr);
          YW.addField(Wr, or, mr, Vr, Fm(mr, or, dr, Zr)), Wr[Qr][mr] && Object.defineProperty(rr.prototype, mr, Wr[Qr][mr]), ("string" === typeof Vr || GW(Vr)) && (Wr[ar] || Object.defineProperty(Wr, ar, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Wr[ar][or] = "string" === typeof Vr ? WW[Vr] : IW(Vr.quantized))
        },
        setFields(rr, Wr) {
          const or = rr.prototype.constructor;
          vW.register(or);
          const mr = Object.getPrototypeOf(or),
            xr = mr && mr[Symbol.metadata],
            Vr = YW.initialize(or);
          or[Rr] || (or[Rr] = Om[Rr]), or[gr] || (or[gr] = Om[gr]), or[Xr] || (or[Xr] = Om[Xr]), or.prototype.toJSON || (or.prototype.toJSON = Om.prototype.toJSON);
          let Zr = Vr[Cr] ?? (xr && xr[Cr]) ?? -1;
          Zr++, Vr[ar] || Object.defineProperty(Vr, ar, {
            value: xr?.[ar] ? [...xr[ar]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const dr in Wr) {
            if (void 0 !== Vr[dr]) throw new Error(`@colyseus/schema: Duplicate '${dr}' definition on '${or.name||"(anonymous)"}'.`);
            YW.defineField(or, Vr, Zr, dr, Wr[dr]), Zr++
          }
          return rr
        },
        isDeprecated: (rr, Wr) => !0 === rr[Wr].deprecated,
        initialize(rr) {
          const Wr = Object.getPrototypeOf(rr),
            or = Wr[Symbol.metadata];
          let mr = rr[Symbol.metadata] ?? Object.create(null);
          if (Wr !== Om && mr === or && (mr = Object.create(null), or)) {
            Object.setPrototypeOf(mr, or), Object.defineProperty(mr, Cr, {
              value: or[Cr],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== or[fr] && (Object.defineProperty(mr, fr, {
              value: [...or[fr]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(mr, wr, {
              value: {
                ...or[wr]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const rr of uW) {
              const Wr = or[rr];
              void 0 !== Wr && Object.defineProperty(mr, rr, {
                value: [...Wr],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(mr, Qr, {
              value: {
                ...or[Qr]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(rr, Symbol.metadata, {
            value: mr,
            writable: !1,
            configurable: !0
          }), mr
        },
        isValidInstance: rr => rr.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(rr.constructor[Symbol.metadata], Cr),
        getFields(rr) {
          const Wr = rr[Symbol.metadata],
            or = {};
          for (let mr = 0; mr <= Wr[Cr]; mr++) or[Wr[mr].name] = Wr[mr].type;
          return or
        },
        hasViewTagAtIndex: (rr, Wr) => rr?.[fr]?.includes(Wr),
        hasUnreliableAtIndex: (rr, Wr) => rr?.[Or]?.includes(Wr),
        hasPatchOnlyAtIndex: (rr, Wr) => rr?.[kr]?.includes(Wr),
        hasFullStateOnlyAtIndex: (rr, Wr) => rr?.[cr]?.includes(Wr),
        hasStreamAtIndex: (rr, Wr) => rr?.[br]?.includes(Wr)
      },
      sW = (rr, Wr, or) => rr(Wr, or);
    class yW {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(rr) {
        this.ops = new Uint8Array(Math.max(rr + 1, 1))
      }
      record(rr, Wr) {
        const or = this.ops[rr];
        0 === or ? this.ops[rr] = Wr : (or === xr.DELETE || or === xr.ADD && Wr === xr.DELETE_AND_ADD) && (this.ops[rr] = xr.DELETE_AND_ADD), rr < 32 ? this.dirtyLow |= 1 << rr : this.dirtyHigh |= 1 << rr - 32
      }
      recordDelete(rr, Wr) {
        this.ops[rr] = Wr, rr < 32 ? this.dirtyLow |= 1 << rr : this.dirtyHigh |= 1 << rr - 32
      }
      recordRaw(rr, Wr) {
        this.record(rr, Wr)
      }
      operationAt(rr) {
        const Wr = this.ops[rr];
        return 0 === Wr ? void 0 : Wr
      }
      setOperationAt(rr, Wr) {
        this.ops[rr] = Wr
      }
      forEach(rr) {
        this.forEachWithCtx(rr, sW)
      }
      forEachWithCtx(rr, Wr) {
        let or = this.dirtyLow,
          mr = this.dirtyHigh;
        const xr = this.ops;
        for (; 0 !== or;) {
          const mr = or & -or,
            Vr = 31 - Math.clz32(mr);
          or ^= mr, Wr(rr, Vr, xr[Vr])
        }
        for (; 0 !== mr;) {
          const or = mr & -mr,
            Vr = 31 - Math.clz32(or) + 32;
          mr ^= or, Wr(rr, Vr, xr[Vr])
        }
      }
      size() {
        return PW(this.dirtyLow) + PW(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class iW {
      YG = new Map;
      pureOps = [];
      record(rr, Wr) {
        const or = this.YG.get(rr);
        void 0 === or ? this.YG.set(rr, Wr) : (or === xr.DELETE || or === xr.ADD && Wr === xr.DELETE_AND_ADD) && this.YG.set(rr, xr.DELETE_AND_ADD)
      }
      recordDelete(rr, Wr) {
        this.YG.set(rr, Wr)
      }
      recordRaw(rr, Wr) {
        this.YG.set(rr, Wr)
      }
      recordPure(rr) {
        this.pureOps.push([this.YG.size, rr])
      }
      operationAt(rr) {
        return this.YG.get(rr)
      }
      setOperationAt(rr, Wr) {
        this.YG.has(rr) && this.YG.set(rr, Wr)
      }
      forEach(rr) {
        this.forEachWithCtx(rr, sW)
      }
      forEachWithCtx(rr, Wr) {
        const or = this.pureOps;
        if (or.length > 0) {
          let mr = 0,
            xr = 0;
          for (const [Vr, Zr] of this.YG) {
            for (; mr < or.length && or[mr][0] <= xr;) {
              const xr = or[mr++][1];
              Wr(rr, -xr, xr)
            }
            Wr(rr, Vr, Zr), xr++
          }
          for (; mr < or.length;) {
            const xr = or[mr++][1];
            Wr(rr, -xr, xr)
          }
        } else
          for (const [mr, xr] of this.YG) Wr(rr, mr, xr)
      }
      size() {
        return this.YG.size + this.pureOps.length
      }
      has() {
        return this.YG.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.YG.clear(), this.pureOps.length = 0
      }
      shift(rr) {
        const Wr = new Map;
        for (const [or, mr] of this.YG) Wr.set(or + rr, mr);
        this.YG = Wr
      }
    }

    function PW(rr) {
      return 16843009 * ((rr = (858993459 & (rr -= rr >>> 1 & 1431655765)) + (rr >>> 2 & 858993459)) + (rr >>> 4) & 252645135) >>> 24
    }

    function jW(rr) {
      if (void 0 === rr) return 0;
      let Wr = 0;
      for (let or = 0, mr = rr.length; or < mr; or++) {
        const mr = rr[or];
        mr < 32 && (Wr |= 1 << mr)
      }
      return Wr
    }

    function ro(rr) {
      const Wr = rr.constructor;
      if (Object.prototype.hasOwnProperty.call(Wr, Fr)) return Wr[Fr];
      const or = Wr[Symbol.metadata],
        mr = YW.isValidInstance(rr),
        xr = (or?.[fr]?.length ?? 0) > 0,
        Vr = function(rr) {
          const Wr = [],
            or = [],
            mr = [],
            xr = [],
            Vr = rr?.[Cr];
          if (void 0 === Vr) return {
            names: Wr,
            types: or,
            tags: mr,
            encoders: xr
          };
          const Zr = rr[ar];
          for (let dr = 0; dr <= Vr; dr++) {
            const Vr = rr[dr];
            void 0 !== Vr ? (Wr[dr] = Vr.name, or[dr] = Vr.type, mr[dr] = Vr.tag, xr[dr] = Zr?.[dr]) : (Wr[dr] = void 0, or[dr] = void 0, mr[dr] = void 0, xr[dr] = void 0)
          }
          return {
            names: Wr,
            types: or,
            tags: mr,
            encoders: xr
          }
        }(or),
        Zr = mr && !xr ? void 0 : Wr[nr],
        dr = {
          encoder: Wr[gr],
          filter: Zr,
          metadata: or,
          isSchema: mr,
          filterBitmask: mr ? jW(or?.[fr]) : 0,
          hasAnyFullStateOnly: (or?.[cr]?.length ?? 0) > 0,
          hasAnyUnreliable: (or?.[Or]?.length ?? 0) > 0,
          hasAnyStream: (or?.[br]?.length ?? 0) > 0,
          hasAnyView: xr,
          fullStateOnlyBitmask: jW(or?.[cr]),
          unreliableBitmask: jW(or?.[Or]),
          streamBitmask: jW(or?.[br]),
          names: Vr.names,
          types: Vr.types,
          tags: Vr.tags,
          encoders: Vr.encoders
        };
      return Object.defineProperty(Wr, Fr, {
        value: dr,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), dr
    }

    function Wo(rr, Wr) {
      if (void 0 !== rr.parentRef && Wr(rr.parentRef, rr._parentIndex)) return !0;
      for (let or = rr.extraParents; void 0 !== or; or = or.next)
        if (Wr(or.ref, or.index)) return !0;
      return !1
    }
    const oo = (rr, Wr) => {
        rr.isFieldUnreliable(Wr) ? rr.ensureUnreliableRecorder().record(Wr, xr.ADD) : rr.record(Wr, xr.ADD)
      },
      mo = (rr, Wr) => rr(Wr);

    function xo(rr, Wr, or) {
      const mr = rr.refTarget;
      if (void 0 !== mr[Ur]) {
        if (rr.isPatchOnly) return;
        if (Array.isArray(mr.items)) {
          const rr = mr.items;
          for (let mr = 0, xr = rr.length; mr < xr; mr++) void 0 !== rr[mr] && or(Wr, mr)
        } else if (void 0 !== mr.journal)
          for (const [rr, xr] of mr.journal.keyByIndex) mr.$items.has(xr) && or(Wr, rr);
        else if (void 0 !== mr.$items)
          for (const rr of mr.$items.keys()) or(Wr, rr)
      } else {
        const xr = rr.metadata;
        if (!xr) return;
        const Vr = xr[Cr] ?? -1,
          Zr = xr[hr],
          dr = rr.encDescriptor.names;
        for (let rr = 0; rr <= Vr; rr++) {
          const xr = dr[rr];
          if (void 0 === xr) continue;
          if (Zr && Zr.includes(rr)) continue;
          const Vr = mr[xr];
          void 0 !== Vr && null !== Vr && or(Wr, rr)
        }
      }
    }

    function Vo(rr, Wr, or, mr) {
      ! function(rr, Wr, or) {
        if (!Wr) return;
        const mr = Wr[Nr],
          xr = !mr._isSchema;
        let Vr;
        xr ? (Wr = mr.parent, or = mr.parentIndex, Vr = Wr?.[Nr].metadata) : Vr = mr.metadata;
        const Zr = (Vr?.[kr]?.includes(or) ? Co : 0) | (Vr?.[cr]?.includes(or) ? Ao : 0),
          dr = mr.flags & Oo | Zr,
          Rr = rr.flags;
        rr.flags = Rr | dr;
        dr & ~Rr & Ao && (rr.reset(), rr.unreliableRecorder?.reset());
        const gr = rr.root?.types;
        if (!gr?.hasFilters) return;
        const Xr = Vr?.[fr]?.includes(or) ?? !1,
          nr = Vr?.[br]?.includes(or) ?? !1,
          Sr = mr.isFiltered || Xr || nr;
        if (rr.isFiltered = Sr, nr && !xr) {
          rr.isStreamCollection = !0;
          const Wr = CW(rr.ref);
          if (void 0 === Wr.priority) {
            const rr = YW.getStreamPriority(Vr, or);
            void 0 !== rr && (Wr.priority = rr)
          }
          rr.root?.registerStream(rr.ref)
        }
        if (Sr) {
          const Wr = Ro(rr);
          rr.isVisibilitySharedWithParent = mr.isFiltered && Wr && !nr && (!Xr || xr && Vr[or].tag !== Um)
        }
      }(rr, Wr, or), rr.isFullStateOnly || (rr.has() && rr.root?.enqueueChangeTree(rr), rr.unreliableRecorder?.has() && rr.root?.enqueueUnreliable(rr), rr.has() || rr.unreliableRecorder?.has() || rr.root?.enqueueChangeTree(rr))
    }

    function Zo(rr) {
      const Wr = rr.pendingFilterRefresh;
      for (let or = 0; or < Wr.length; or++) {
        const rr = Wr[or];
        0 !== (rr.flags & wo) && go(rr)
      }
      Wr.length = 0
    }

    function Ro(rr) {
      return rr._isSchema || "string" !== typeof rr.refTarget[Ur]
    }

    function go(rr) {
      rr.flags &= ~wo;
      const Wr = rr.root;
      if (void 0 === Wr || void 0 === rr.parentRef) return;
      const or = Ro(rr);
      let mr = Bo(rr, rr.parentRef, rr._parentIndex, or);
      for (let Vr = rr.extraParents; void 0 !== Vr && mr !== Eo; Vr = Vr.next) mr |= Bo(rr, Vr.ref, Vr.index, or);
      if (0 === mr) return;
      rr.isVisibilitySharedWithParent = 0 !== (mr & So);
      const xr = 0 === (mr & no);
      xr !== rr.isFiltered && (rr.isFiltered = xr, xr || rr.isFullStateOnly || (rr.forEachLiveWithCtx(rr, oo), rr.has() && Wr.enqueueChangeTree(rr), rr.unreliableRecorder?.has() && Wr.enqueueUnreliable(rr)), rr.forEachChildWithCtx(rr, No))
    }
    const Xo = 1,
      no = 2,
      So = 4,
      Eo = Xo | no | So;

    function Bo(rr, Wr, or, mr) {
      const xr = Wr[Nr];
      if (xr.root !== rr.root || ! function(rr, Wr, or) {
          const mr = Wr.refTarget;
          if (Wr.isArray) {
            const Wr = mr.items,
              xr = Wr[or];
            if (void 0 !== xr && xr[Nr] === rr) return !0;
            for (let or = 0, mr = Wr.length; or < mr; or++) {
              const mr = Wr[or];
              if (void 0 !== mr && mr[Nr] === rr) return !0
            }
            return !1
          }
          const xr = Wr.getValue(or);
          return void 0 !== xr && xr[Nr] === rr
        }(rr, xr, or)) return 0;
      xr.flags & wo && go(xr);
      let Vr = Xo;
      if (xr._isSchema) {
        void 0 !== xr.encDescriptor.tags[or] || xr.isFieldStream(or) || (xr.isFiltered ? mr && (Vr |= So) : Vr |= no)
      } else if (xr.isFiltered) {
        if (mr && !xr.isStreamCollection) {
          const rr = xr.parent?.[Nr];
          (rr?._isSchema ? rr.encDescriptor.tags[xr.parentIndex] : void 0) !== Um && (Vr |= So)
        }
      } else Vr |= no;
      return Vr
    }
    const No = (rr, Wr, or) => {
      go(Wr)
    };

    function Uo(rr, Wr, or, mr) {
      if (rr.addParent(Wr, mr), !or) return;
      const xr = or.add(rr);
      or !== rr.root && (rr.root = or, Vo(rr, Wr, mr));
      const Vr = Wr?.[Nr];
      if (void 0 !== Vr && void 0 !== Vr.subscribedViews && void 0 !== Wr[Ur] && function(rr, Wr, or, mr) {
          const xr = rr.subscribedViews;
          if (void 0 === xr) return;
          const Vr = rr.isStreamCollection,
            Zr = Vr ? rr.ref : void 0,
            dr = Vr ? void 0 : or[Nr];
          for (let Rr = 0, gr = xr.length; Rr < gr; Rr++) {
            let rr = xr[Rr];
            for (; 0 !== rr;) {
              const or = rr & -rr;
              rr ^= or;
              const gr = 32 * Rr + (31 - Math.clz32(or)),
                Xr = mr.activeViews.get(gr),
                nr = Xr?.deref();
              void 0 !== nr ? Vr ? kW(Zr, gr, Wr) : void 0 !== dr && nr.markVisible(dr) : xr[Rr] &= ~or
            }
          }
        }(Vr, mr, rr.ref, or), xr) {
        let Wr = Ko[Lo];
        void 0 === Wr && (Wr = {
          parentRef: void 0,
          root: void 0
        }, Ko[Lo] = Wr), Wr.parentRef = rr.ref, Wr.root = or, Lo++, Do(rr, Wr, Qo), Lo--
      }
    }

    function zo(rr, Wr, or) {
      rr(Wr, or)
    }

    function Do(rr, Wr, or) {
      const mr = rr.refTarget;
      if (mr[Ur]) {
        if ("string" !== typeof mr[Ur]) {
          const rr = mr.items;
          if (void 0 !== rr)
            for (let mr = 0, xr = rr.length; mr < xr; mr++) {
              const xr = rr[mr];
              xr && or(Wr, xr[Nr], mr)
            } else {
              const rr = mr.$items,
                xr = mr._collectionIndexes;
              for (const mr of rr.keys()) {
                const Vr = rr.get(mr);
                Vr && or(Wr, Vr[Nr], xr?.[mr] ?? mr)
              }
            }
        }
      } else {
        const xr = rr.metadata,
          Vr = xr?.[Ar];
        if (!Vr) return;
        const Zr = rr.encDescriptor.names;
        for (let rr = 0, dr = Vr.length; rr < dr; rr++) {
          const xr = Vr[rr],
            dr = mr[Zr[xr]];
          dr && or(Wr, dr[Nr], xr)
        }
      }
    }

    function po(rr, Wr, or) {
      Wr.root !== rr ? Wr.setRoot(rr) : rr.add(Wr)
    }
    const Ko = [];
    let Lo = 0;

    function Qo(rr, Wr, or) {
      if (Wr.root === rr.root) return rr.root.add(Wr), void rr.root.moveNextToParent(Wr);
      Wr.setParent(rr.parentRef, rr.root, or)
    }

    function Fo(rr, Wr, or) {
      const mr = (3 & or) << 3;
      return or < 4 ? rr >>> mr & 255 : Wr >>> mr & 255
    }
    const ao = (rr, Wr, or) => rr(Wr, or);
    const Co = 16,
      Ao = 32,
      fo = 128,
      wo = 256,
      Oo = Co | Ao;
    class ko {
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
      set isFiltered(rr) {
        this.flags = rr ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(rr) {
        this.flags = rr ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(rr) {
        this.flags = rr ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(rr) {
        this.flags = rr ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Co)
      }
      set isPatchOnly(rr) {
        this.flags = rr ? this.flags | Co : this.flags & ~Co
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Ao)
      }
      set isFullStateOnly(rr) {
        this.flags = rr ? this.flags | Ao : this.flags & ~Ao
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(rr) {
        this.flags = rr ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & fo)
      }
      set needsRestage(rr) {
        this.flags = rr ? this.flags | fo : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new yW(this.metadata?.[Cr] ?? 0) : new iW), this.unreliableRecorder
      }
      isFieldUnreliable(rr) {
        const Wr = this.encDescriptor;
        return !!Wr.hasAnyUnreliable && (rr < 32 ? 0 !== (Wr.unreliableBitmask & 1 << rr) : YW.hasUnreliableAtIndex(this.metadata, rr))
      }
      isFieldFullStateOnly(rr) {
        if (this.isFullStateOnly) return !0;
        const Wr = this.encDescriptor;
        return !!Wr.hasAnyFullStateOnly && (rr < 32 ? 0 !== (Wr.fullStateOnlyBitmask & 1 << rr) : YW.hasFullStateOnlyAtIndex(this.metadata, rr))
      }
      isFieldStream(rr) {
        const Wr = this.encDescriptor;
        return !!Wr.hasAnyStream && (rr < 32 ? 0 !== (Wr.streamBitmask & 1 << rr) : YW.hasStreamAtIndex(this.metadata, rr))
      }
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        this.ref = rr, this.refTarget = Wr;
        const or = ro(rr);
        this.encDescriptor = or, this.metadata = or.metadata;
        const mr = or.isSchema;
        if (this._isSchema = mr, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, mr) {
          const rr = this.metadata?.[Cr] ?? 0;
          rr > 7 && (this.ops = new Uint8Array(rr + 1))
        } else this.collDirty = new Map
      }
      _opAt(rr) {
        const Wr = this.ops;
        if (void 0 !== Wr) return Wr[rr];
        const or = (3 & rr) << 3;
        return rr < 4 ? this.opsLow >>> or & 255 : this.opsHigh >>> or & 255
      }
      _opPut(rr, Wr) {
        const or = this.ops;
        if (void 0 !== or) return void(or[rr] = Wr);
        const mr = (3 & rr) << 3,
          xr = ~(255 << mr);
        rr < 4 ? this.opsLow = this.opsLow & xr | Wr << mr : this.opsHigh = this.opsHigh & xr | Wr << mr
      }
      _markDirty(rr) {
        rr < 32 ? this.dirtyLow |= 1 << rr : this.dirtyHigh |= 1 << rr - 32
      }
      record(rr, Wr) {
        if (this._isSchema) {
          const or = this._opAt(rr);
          0 === or ? this._opPut(rr, Wr) : (or === xr.DELETE || or === xr.ADD && Wr === xr.DELETE_AND_ADD) && this._opPut(rr, xr.DELETE_AND_ADD), this._markDirty(rr)
        } else {
          const or = this.collDirty,
            mr = or.get(rr);
          let Vr;
          Vr = void 0 === mr ? Wr : mr === xr.DELETE || mr === xr.ADD && Wr === xr.DELETE_AND_ADD ? xr.DELETE_AND_ADD : mr, or.set(rr, Vr)
        }
      }
      recordDelete(rr, Wr) {
        this._isSchema ? (this._opPut(rr, Wr), this._markDirty(rr)) : this.collDirty.set(rr, Wr)
      }
      recordRaw(rr, Wr) {
        this._isSchema ? (this._opPut(rr, Wr), this._markDirty(rr)) : this.collDirty.set(rr, Wr)
      }
      recordPure(rr) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, rr])
      }
      operationAt(rr) {
        if (this._isSchema) {
          const Wr = this._opAt(rr);
          return 0 === Wr ? void 0 : Wr
        }
        return this.collDirty.get(rr)
      }
      setOperationAt(rr, Wr) {
        if (this._isSchema) this._opPut(rr, Wr);
        else {
          const or = this.collDirty;
          or.has(rr) && or.set(rr, Wr)
        }
      }
      forEach(rr) {
        this.forEachWithCtx(rr, ao)
      }
      forEachWithCtx(rr, Wr) {
        if (this._isSchema) {
          let or = this.dirtyLow,
            mr = this.dirtyHigh;
          const xr = this.ops;
          if (void 0 !== xr) {
            for (; 0 !== or;) {
              const mr = or & -or,
                Vr = 31 - Math.clz32(mr);
              or ^= mr, Wr(rr, Vr, xr[Vr])
            }
            for (; 0 !== mr;) {
              const or = mr & -mr,
                Vr = 31 - Math.clz32(or) + 32;
              mr ^= or, Wr(rr, Vr, xr[Vr])
            }
          } else {
            const mr = this.opsLow,
              xr = this.opsHigh;
            for (; 0 !== or;) {
              const Vr = or & -or,
                Zr = 31 - Math.clz32(Vr);
              or ^= Vr, Wr(rr, Zr, Fo(mr, xr, Zr))
            }
          }
          return
        }
        const or = this.collDirty,
          mr = this.collPureOps;
        if (void 0 !== mr && mr.length > 0) {
          let xr = 0,
            Vr = 0;
          for (const [Zr, dr] of or) {
            for (; xr < mr.length && mr[xr][0] <= Vr;) {
              const or = mr[xr++][1];
              Wr(rr, -or, or)
            }
            Wr(rr, Zr, dr), Vr++
          }
          for (; xr < mr.length;) {
            const or = mr[xr++][1];
            Wr(rr, -or, or)
          }
        } else
          for (const [xr, Vr] of or) Wr(rr, xr, Vr)
      }
      size() {
        return this._isSchema ? PW(this.dirtyLow) + PW(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(rr, Wr) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const or = this.collDirty,
          mr = new Map,
          Vr = !this.paused && !this.isFullStateOnly;
        if (rr > 0)
          for (const [xr, Zr] of or) xr < rr && mr.set(xr, Zr);
        if (Vr)
          for (let Zr = 0; Zr < Wr; Zr++) mr.set(rr + Zr, xr.ADD);
        for (const [xr, Zr] of or) xr >= rr && mr.set(xr + Wr, Zr);
        this.collDirty = mr, Vr && this.root?.enqueueChangeTree(this)
      }
      removeAt(rr, Wr) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const or = this.collDirty,
          mr = rr + Wr;
        let xr = !1;
        for (const Zr of or.keys())
          if (Zr >= mr) {
            xr = !0;
            break
          } if (!xr) {
          for (let Wr = rr; Wr < mr; Wr++) or.delete(Wr);
          return
        }
        const Vr = new Map;
        for (const [Zr, dr] of or) Zr < rr ? Vr.set(Zr, dr) : Zr >= mr && Vr.set(Zr - Wr, dr);
        this.collDirty = Vr
      }
      unshift(rr) {
        this.insertAt(0, rr)
      }
      setRoot(rr) {
        ! function(rr, Wr) {
          rr.root = Wr;
          const or = Wr.add(rr);
          Vo(rr, rr.parent, rr.parentIndex), or && Do(rr, Wr, po)
        }(this, rr)
      }
      setParent(rr, Wr, or) {
        Uo(this, rr, Wr, or)
      }
      forEachChild(rr) {
        Do(this, rr, zo)
      }
      forEachChildWithCtx(rr, Wr) {
        Do(this, rr, Wr)
      }
      forEachLive(rr) {
        xo(this, rr, mo)
      }
      forEachLiveWithCtx(rr, Wr) {
        xo(this, rr, Wr)
      }
      operation(rr) {
        this.paused || this.isFullStateOnly || (this.recordPure(rr), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(rr, Wr, or) {
        if (!this.paused && !this.isFieldFullStateOnly(rr)) {
          if (this.isFieldUnreliable(rr) && !this.isNew) {
            const mr = this.ensureUnreliableRecorder();
            return or ? mr.recordRaw(rr, Wr) : mr.record(rr, Wr), void this.root?.enqueueUnreliable(this)
          }
          or ? this.recordRaw(rr, Wr) : this.record(rr, Wr), this.root?.enqueueChangeTree(this)
        }
      }
      change(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xr.ADD;
        this._routeAndRecord(rr, Wr, !1)
      }
      indexedOperation(rr, Wr) {
        this._routeAndRecord(rr, Wr, !0)
      }
      getChange(rr) {
        return this.operationAt(rr)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(rr) {
        const Wr = this.paused;
        this.paused = !0;
        try {
          return rr()
        } finally {
          this.paused = Wr
        }
      }
      markDirty(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xr.ADD;
        const or = this.paused;
        this.paused = !1;
        try {
          this.change(rr, Wr)
        } finally {
          this.paused = or
        }
      }
      getValue(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[Sr](rr, Wr)
      }
      delete(rr, Wr) {
        if (void 0 === rr) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${rr}'`)
          } catch (Rx) {
            console.warn(Rx)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(rr)) return this.getValue(rr);
        const or = this.isFieldUnreliable(rr) && !this.isNew;
        or ? this.ensureUnreliableRecorder().recordDelete(rr, Wr ?? xr.DELETE) : this.recordDelete(rr, Wr ?? xr.DELETE);
        const mr = this.getValue(rr);
        return mr && mr[Nr] && this.root?.remove(mr[Nr]), or ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), mr
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Dr]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Dr]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Dr]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const rr = rr => {
          if (rr < 0) return;
          const Wr = this.getValue(rr);
          Wr && Wr[Nr] && Wr[Nr].discardAll()
        };
        this.forEach(rr), this.unreliableRecorder?.forEach(rr), this.discard()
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
      addParent(rr, Wr) {
        ! function(rr, Wr, or) {
          if (rr.parentRef) {
            if (rr.parentRef[Nr] === Wr[Nr]) return void(rr._parentIndex = or);
            if (Wo(rr, ((rr, or) => rr[Nr] === Wr[Nr]))) return void(rr._parentIndex = or)
          }
          void 0 === rr.parentRef ? (rr.parentRef = Wr, rr._parentIndex = or) : (rr.extraParents = {
            ref: rr.parentRef,
            index: rr._parentIndex,
            next: rr.extraParents
          }, rr.parentRef = Wr, rr._parentIndex = or)
        }(this, rr, Wr)
      }
      setParentIndex(rr, Wr) {
        ! function(rr, Wr, or) {
          if (void 0 !== rr.extraParents)
            if (rr.parentRef[Nr] !== Wr[Nr]) {
              for (let mr = rr.extraParents; void 0 !== mr; mr = mr.next)
                if (mr.ref[Nr] === Wr[Nr]) return void(mr.index = or)
            } else rr._parentIndex = or;
          else rr._parentIndex = or
        }(this, rr, Wr)
      }
      removeParent() {
        return function(rr, Wr) {
          if (rr.parentRef && rr.parentRef[Nr] === Wr[Nr]) return rr.extraParents ? (rr.parentRef = rr.extraParents.ref, rr._parentIndex = rr.extraParents.index, rr.extraParents = rr.extraParents.next) : (rr.parentRef = void 0, rr._parentIndex = void 0), !0;
          let or = rr.extraParents,
            mr = null;
          for (; or;) {
            if (or.ref[Nr] === Wr[Nr]) return mr ? mr.next = or.next : rr.extraParents = or.next, !0;
            mr = or, or = or.next
          }
          return void 0 === rr.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(rr) {
        return function(rr, Wr) {
          if (void 0 !== rr.parentRef && Wr(rr.parentRef, rr._parentIndex)) return {
            ref: rr.parentRef,
            index: rr._parentIndex
          };
          for (let or = rr.extraParents; void 0 !== or; or = or.next)
            if (Wr(or.ref, or.index)) return {
              ref: or.ref,
              index: or.index
            }
        }(this, rr)
      }
      hasParent(rr) {
        return Wo(this, rr)
      }
      indexInParent(rr) {
        return function(rr, Wr) {
          if (rr.parentRef && rr.parentRef[Nr] === Wr[Nr]) return rr._parentIndex;
          for (let or = rr.extraParents; void 0 !== or; or = or.next)
            if (or.ref[Nr] === Wr[Nr]) return or.index
        }(this, rr)
      }
      getAllParents() {
        return function(rr) {
          const Wr = [];
          rr.parentRef && Wr.push({
            ref: rr.parentRef,
            index: rr._parentIndex
          });
          let or = rr.extraParents;
          for (; or;) Wr.push({
            ref: or.ref,
            index: or.index
          }), or = or.next;
          return Wr
        }(this)
      }
    }
    class ho {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(rr) {
        this.ref = rr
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
      untracked(rr) {
        return rr()
      }
      markDirty() {}
      forEachChild(rr) {
        const Wr = this.ref;
        if (Wr[Ur]) {
          if ("string" !== typeof Wr[Ur])
            for (const [or, mr] of Wr.entries()) mr && rr(mr[Nr], Wr._collectionIndexes?.[or] ?? or);
          return
        }
        const or = Wr.constructor,
          mr = or?.[Symbol.metadata];
        if (!mr) return;
        const xr = mr[Ar] ?? [];
        for (let Vr = 0; Vr < xr.length; Vr++) {
          const or = xr[Vr],
            Zr = Wr[mr[or].name];
          Zr && rr(Zr[Nr], or)
        }
      }
      forEachChildWithCtx(rr, Wr) {
        this.forEachChild(((or, mr) => Wr(rr, or, mr)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function co(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
      var or;
      Object.defineProperty(rr, Nr, {
        value: (or = Wr, new ho(or)),
        enumerable: !1,
        writable: !0
      })
    }

    function bo(rr, Wr, or, mr, Vr, Zr, Rr) {
      void 0 !== Rr ? Rr(Wr, mr, Zr) : "string" === typeof or ? WW[or]?.(Wr, mr, Zr) : null != or[Symbol.metadata] ? (WW.number(Wr, mr[dr], Zr), (Vr & xr.ADD) === xr.ADD && rr.tryEncodeTypeId(Wr, or, mr.constructor, Zr)) : WW.number(Wr, mr[dr], Zr)
    }
    const Go = function(rr, Wr, or, mr, Vr, Zr, dr, Rr) {
        if (Wr[Zr.offset++] = 255 & (mr | Vr), Vr === xr.DELETE) return;
        const gr = or.encDescriptor,
          Xr = or.ref,
          nr = Xr[Lr][mr] ?? Xr[gr.names[mr]];
        bo(rr, Wr, gr.types[mr], nr, Vr, Zr, gr.encoders[mr])
      },
      to = function(rr, Wr, or, mr, Vr, Zr) {
        if (Wr[Zr.offset++] = 255 & Vr, WW.number(Wr, mr, Zr), Vr === xr.DELETE) return;
        const dr = or.ref;
        if ((Vr & xr.ADD) === xr.ADD) {
          const rr = dr.$indexes.get(mr);
          WW.string(Wr, rr, Zr)
        }
        bo(rr, Wr, dr[Ur], dr[Sr](mr), Vr, Zr)
      },
      eo = function(rr, Wr, or, mr, Vr, Zr) {
        if (Wr[Zr.offset++] = 255 & Vr, WW.number(Wr, mr, Zr), Vr === xr.DELETE) return;
        const dr = or.ref;
        bo(rr, Wr, dr[Ur], dr[Sr](mr), Vr, Zr)
      },
      Io = function(rr, Wr, or, mr, Vr, Zr) {
        const dr = or.ref;
        (Vr & xr.ADD) === xr.ADD && "function" === typeof dr.set ? to(rr, Wr, or, mr, Vr, Zr) : eo(rr, Wr, or, mr, Vr, Zr)
      },
      vo = function(rr, Wr, or, mr, Vr, Zr, Rr, gr) {
        const Xr = or.refTarget,
          nr = Xr[Ur],
          Er = "string" !== typeof nr;
        let Br;
        if (gr && or.isFiltered && Er) {
          const rr = Xr.tmpItems[mr];
          if (!rr) return;
          if (Br = rr[dr], Vr === xr.DELETE) Vr = xr.DELETE_BY_REFID;
          else if ((Vr & xr.ADD) === xr.ADD) Vr = xr.ADD_BY_REFID;
          else if ((Vr & xr.MOVE) === xr.MOVE) return
        } else if (Vr === xr.DELETE && Er) {
          const rr = Xr.tmpItems[mr];
          if (!rr) return;
          Br = rr[dr], Vr = xr.DELETE_BY_REFID
        } else Br = mr;
        if (Wr[Zr.offset++] = 255 & Vr, WW.number(Wr, Br, Zr), Vr === xr.DELETE || Vr === xr.DELETE_BY_REFID) return;
        bo(rr, Wr, nr, Xr[Sr](mr, Rr), Vr, Zr)
      };

    function Mo(rr, Wr, or, mr, Vr, Zr, Rr) {
      const gr = rr.resyncVisited;
      let Xr = gr.get(rr.currentRefId);
      if (void 0 === Xr && gr.set(rr.currentRefId, Xr = new Set), Xr.add(mr), void 0 !== Vr && or === xr.ADD && Vr !== Zr) {
        const or = Vr[dr];
        void 0 !== or && (rr.root.removeRef(or), Rr?.push({
          ref: Wr,
          refId: rr.currentRefId,
          op: xr.DELETE,
          dynamicIndex: mr,
          value: void 0,
          previousValue: Vr
        }))
      }
    }

    function Jo(rr, Wr, or, mr) {
      const xr = Wr[dr];
      if (void 0 === xr || or.has(xr)) return;
      or.add(xr);
      const Vr = Wr.constructor[Symbol.metadata],
        Zr = Vr?.[Ar];
      if (void 0 === Zr) return;
      const Rr = Vr[kr];
      for (let dr = 0; dr < Zr.length; dr++) {
        const xr = Zr[dr];
        if (void 0 !== Rr && Rr.includes(xr)) continue;
        const gr = Vr[xr],
          Xr = Wr[gr.name];
        Xr && (Om.is(gr.type) ? Jo(rr, Xr, or, mr) : qo(rr, Xr, or, mr))
      }
    }

    function qo(rr, Wr, or, mr) {
      const Vr = Wr[zr] ?? Wr,
        Zr = Vr[dr];
      if (void 0 === Zr || or.has(Zr)) return;
      or.add(Zr);
      const Rr = rr.resyncVisited.get(Zr);
      if (void 0 === Rr) return;
      const gr = rr.root;
      Vr[Br](Rr, ((rr, or) => {
        mr?.push({
          ref: Wr,
          refId: Zr,
          op: xr.DELETE,
          dynamicIndex: or,
          value: void 0,
          previousValue: rr
        });
        const Vr = rr?.[dr];
        void 0 !== Vr && gr.removeRef(Vr)
      }), (Wr => {
        Om.isSchema(Wr) && Jo(rr, Wr, or, mr)
      }))
    }
    const Ho = 1,
      uo = 2,
      To = 3,
      Yo = 4,
      so = 5;

    function yo(rr, Wr, or, mr, Vr, Zr, Rr, gr, Xr) {
      const nr = rr.root;
      let Sr;
      if ((Wr & xr.DELETE) === xr.DELETE) {
        const rr = Vr?.[dr];
        void 0 !== rr && nr.removeRef(rr), Wr !== xr.DELETE_AND_ADD && or[Er](mr), Sr = void 0
      }
      if (Wr === xr.DELETE);
      else if ("string" === typeof Zr) Sr = pW[Zr](Rr, gr);
      else if (GW(Zr)) Sr = function(rr, Wr, or) {
        return eW(rr, (0, pW[rr.wire])(Wr, or))
      }(Zr.quantized, Rr, gr);
      else if (Om.is(Zr)) {
        const or = pW.number(Rr, gr);
        if (Sr = nr.refs.get(or), (Wr & xr.ADD) === xr.ADD) {
          const mr = rr.getInstanceType(Rr, gr, Zr);
          Sr || (Sr = rr.createInstanceOfType(mr)), nr.addRef(or, Sr, Sr !== Vr || Wr === xr.DELETE_AND_ADD && Sr === Vr)
        }
      } else {
        const or = (Br = Object.keys(Zr)[0], KW[Br]),
          mr = pW.number(Rr, gr);
        null !== rr.resyncVisited && function(rr, Wr) {
          const or = rr.resyncVisited;
          or.has(Wr) || or.set(Wr, new Set)
        }(rr, mr);
        const Er = nr.refs.has(mr) ? Vr || nr.refs.get(mr) : or.constructor.initializeForDecoder();
        if (Sr = Er.clone(!0), Sr[Ur] = Object.values(Zr)[0], Vr) {
          let rr = Vr[dr];
          if (void 0 !== rr && mr !== rr) {
            (Wr & xr.DELETE) !== xr.DELETE && nr.removeRef(rr);
            const or = Vr.entries();
            let mr;
            for (;
              (mr = or.next()) && !mr.done;) {
              const [Wr, or] = mr.value;
              "object" === typeof or && (rr = or[dr]), Xr?.push({
                ref: Vr,
                refId: rr,
                op: xr.DELETE,
                field: Wr,
                value: void 0,
                previousValue: or
              })
            }
          }
        }
        nr.addRef(mr, Sr, Er !== Vr || Wr === xr.DELETE_AND_ADD && Er === Vr)
      }
      var Br;
      return Sr
    }
    const io = function(rr, Wr, or, mr, xr) {
        const Vr = Wr[or.offset++],
          Zr = mr.constructor[Symbol.metadata],
          dr = Vr >> 6 << 6,
          Rr = Vr % (dr || 255),
          gr = Zr[Rr];
        if (void 0 === gr) return console.warn("@colyseus/schema: field not defined at", {
          index: Rr,
          ref: mr.constructor.name,
          metadata: Zr
        }), -1;
        const Xr = !0 === gr.deprecated,
          nr = Xr ? void 0 : mr[Sr](Rr),
          Er = yo(rr, dr, mr, Rr, nr, gr.type, Wr, or, xr);
        Xr || (null !== Er && void 0 !== Er && (mr[gr.name] = Er), nr !== Er && xr?.push({
          ref: mr,
          refId: rr.currentRefId,
          op: dr,
          field: gr.name,
          value: Er,
          previousValue: nr
        }))
      },
      Po = function(rr, Wr, or, mr, Vr) {
        const Zr = mr[zr] ?? mr,
          dr = Wr[or.offset++];
        if (dr === xr.CLEAR) return rr.removeChildRefs(Zr, Vr), void Zr.clear();
        const Rr = pW.number(Wr, or),
          gr = Zr[Ur],
          Xr = Zr.constructor.COLLECTION_KIND;
        let nr;
        (dr & xr.ADD) === xr.ADD ? Xr === Ho ? (nr = pW.string(Wr, or), Zr.setIndex(Rr, nr)) : nr = Rr : nr = Zr.getIndex(Rr);
        const Er = Zr[Sr](Rr),
          Br = yo(rr, dr, mr, Rr, Er, gr, Wr, or, Vr);
        if (null !== rr.resyncVisited && Mo(rr, mr, dr, nr, Er, Br, Vr), null !== Br && void 0 !== Br) switch (Xr) {
          case Ho:
            Zr.$items.set(nr, Br);
            break;
          case uo:
            Zr.$setAt(Rr, Br, null !== rr.resyncVisited && dr === xr.ADD ? xr.REPLACE : dr);
            break;
          case To:
          case Yo:
          case so:
            Zr.$items.has(Rr) || (Zr.$items.set(Rr, Br), "number" === typeof Zr.$refId && Rr >= Zr.$refId && (Zr.$refId = Rr + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${Zr.constructor?.name} \u2014 item at index ${Rr} was not stored.`)
        }
        Er !== Br && Vr?.push({
          ref: mr,
          refId: rr.currentRefId,
          op: dr,
          dynamicIndex: nr,
          value: Br,
          previousValue: Er
        })
      },
      jo = function(rr, Wr, or, mr, Vr) {
        const Zr = mr[zr] ?? mr;
        let dr, Rr = Wr[or.offset++];
        if (Rr === xr.CLEAR) return rr.removeChildRefs(Zr, Vr), void Zr.clear();
        if (Rr === xr.REVERSE) return void Zr.items.reverse();
        if (Rr === xr.DELETE_BY_REFID) {
          const Rr = pW.number(Wr, or),
            gr = rr.root.refs.get(Rr);
          if (void 0 === gr) return;
          if (rr.root.removeRef(Rr), dr = Zr.findIndex((rr => rr === gr)), -1 === dr) return;
          return Zr[Er](dr), void Vr?.push({
            ref: mr,
            refId: rr.currentRefId,
            op: xr.DELETE,
            dynamicIndex: dr,
            value: void 0,
            previousValue: gr
          })
        }
        if (Rr === xr.ADD_BY_REFID) {
          const mr = pW.number(Wr, or),
            xr = rr.root.refs.get(mr);
          xr && (dr = Zr.findIndex((rr => rr === xr))), -1 !== dr && void 0 !== dr || (dr = Zr.length)
        } else dr = pW.number(Wr, or);
        const gr = Zr[Ur];
        let Xr = dr;
        const nr = Zr.items[dr],
          Sr = yo(rr, Rr, mr, dr, nr, gr, Wr, or, Vr);
        null !== rr.resyncVisited && Mo(rr, mr, Rr, dr, nr, Sr, Vr), null !== Sr && void 0 !== Sr && Sr !== nr && Zr.$setAt(dr, Sr, null !== rr.resyncVisited && Rr === xr.ADD ? xr.REPLACE : Rr), nr !== Sr && Vr?.push({
          ref: mr,
          refId: rr.currentRefId,
          op: Rr,
          dynamicIndex: Xr,
          value: Sr,
          previousValue: nr
        })
      };
    class rm extends Error {}

    function Wm(rr, Wr, or, mr) {
      if (!(rr instanceof Wr)) throw new rm(`a '${Wr.name}' was expected, but '${rr&&rr.constructor.name}' was provided in ${or.constructor.name}#${mr}`)
    }
    const om = (rr, Wr) => {
        const or = rr.toString(),
          mr = Wr.toString();
        return or < mr ? -1 : or > mr ? 1 : 0
      },
      mm = {
        get: (rr, Wr) => "symbol" === typeof Wr || isNaN(Wr) ? Reflect.get(rr, Wr) : rr.items[Wr],
        set: (rr, Wr, or) => {
          if ("symbol" !== typeof Wr && !isNaN(Wr)) {
            if (void 0 === or || null === or) rr.$deleteAt(Wr);
            else {
              let mr;
              if (or[Nr]) {
                Wm(or, rr[Ur], rr, Wr);
                const Vr = rr.items[Wr];
                rr.isMovingItems ? (mr = rr.$wireIndex(Number(Wr)), void 0 !== Vr ? or[Nr].isNew ? rr[Nr].indexedOperation(mr, xr.MOVE_AND_ADD) : (rr[Nr].getChange(mr) & xr.DELETE) === xr.DELETE ? rr[Nr].indexedOperation(mr, xr.DELETE_AND_MOVE) : rr[Nr].indexedOperation(mr, xr.MOVE) : or[Nr].isNew && rr[Nr].indexedOperation(mr, xr.ADD), or[Nr].setParent(rr, rr[Nr].root, mr)) : mr = rr.$changeAt(Number(Wr), or), void 0 !== Vr && Vr[Nr].root?.remove(Vr[Nr])
              } else mr = rr.$changeAt(Number(Wr), or);
              rr.items[Wr] = or, void 0 !== mr && (rr.tmpItems[mr] = or)
            }
            return !0
          }
          return Reflect.set(rr, Wr, or)
        },
        deleteProperty: (rr, Wr) => ("number" === typeof Wr ? rr.$deleteAt(Wr) : delete rr[Wr], !0),
        has: (rr, Wr) => "symbol" === typeof Wr || isNaN(Number(Wr)) ? Reflect.has(rr, Wr) : Reflect.has(rr.items, Wr)
      };
    class xm {
      [Nr];
      [dr];
      [zr];
      [Ur];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[gr] = vo;
      static[Xr] = jo;
      static COLLECTION_KIND = uo;
      static[nr](rr, Wr, or) {
        if (!or) return !0;
        const mr = rr[zr] ?? rr;
        return "string" === typeof mr[Ur] || or.isChangeTreeVisible(mr.tmpItems[Wr]?.[Nr])
      }
      static is(rr) {
        return Array.isArray(rr) || void 0 !== rr.array
      }
      static from(rr) {
        return new xm(...Array.from(rr))
      }
      constructor() {
        this[Ur] = void 0, this[zr] = this;
        const rr = new Proxy(this, mm);
        return Object.defineProperty(this, Nr, {
          value: new ko(rr, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), rr
      }
      static initializeForDecoder() {
        const rr = Object.create(xm.prototype);
        rr.items = [], rr.isMovingItems = !1, rr._needsCompaction = !1, rr[Ur] = void 0, rr[zr] = rr;
        const Wr = new Proxy(rr, mm);
        return co(rr, Wr), Wr
      }
      set length(rr) {
        0 === rr ? this.clear() : rr < this.items.length ? this.splice(rr, this.length - rr) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Nr].pause()
      }
      resumeTracking() {
        this[Nr].resume()
      }
      untracked(rr) {
        return this[Nr].untracked(rr)
      }
      get isTrackingPaused() {
        return this[Nr].paused
      }
      push() {
        const rr = this[zr],
          Wr = rr.items,
          or = rr.tmpItems,
          mr = rr[Nr],
          Vr = rr[Ur];
        let Zr = or.length;
        for (let dr = 0, Rr = arguments.length; dr < Rr; dr++, Zr++) {
          const Rr = dr < 0 || arguments.length <= dr ? void 0 : arguments[dr];
          if (void 0 === Rr || null === Rr) return;
          "object" === typeof Rr && Vr && Wm(Rr, Vr, rr, dr), mr.indexedOperation(Zr, xr.ADD), Wr.push(Rr), or.push(Rr), Rr[Nr]?.setParent(this, mr.root, Zr)
        }
        return Zr
      }
      pop() {
        const rr = this[zr],
          Wr = rr.tmpItems,
          or = rr.deletedIndexes;
        let mr = -1;
        for (let Vr = Wr.length - 1; Vr >= 0; Vr--)
          if (!0 !== or[Vr]) {
            mr = Vr;
            break
          } if (mr < 0) return;
        const xr = rr.$isUnsentAdd(mr);
        return rr[Nr].delete(mr), xr ? rr.$cancelAdd(mr) : or[mr] = !0, rr.items.pop()
      }
      at(rr) {
        return rr < 0 && (rr += this.length), this.items[rr]
      }
      $wireIndex(rr) {
        const Wr = this.deletedIndexes;
        if (0 === Wr.length) return rr;
        const or = this.tmpItems;
        let mr = 0;
        for (let xr = 0; xr < or.length; xr++)
          if (!0 !== Wr[xr]) {
            if (mr === rr) return xr;
            mr++
          } return or.length + (rr - mr)
      }
      $isUnsentAdd(rr) {
        const Wr = this[Nr];
        return 0 === (576 & Wr.flags) && !Wr.paused && "string" !== typeof this[Ur] && Wr.operationAt(rr) === xr.ADD
      }
      $cancelAdd(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const or = this[Nr],
          mr = this.tmpItems[rr];
        this.tmpItems.splice(rr, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(rr, 1), or.removeAt(rr, 1);
        const xr = mr?.[Nr];
        void 0 !== xr && void 0 === xr.root && xr.removeParent(this), Wr && this.$reindexChildren(rr)
      }
      $reindexChildren(rr, Wr) {
        if (!this[Nr].hasFilteredFields) return;
        if ("string" === typeof this[Ur]) return;
        const or = this.tmpItems,
          mr = or.length;
        if (void 0 !== Wr)
          for (; rr < mr && or[rr] === Wr[rr];) rr++;
        for (let xr = rr; xr < mr; xr++) or[xr]?.[Nr]?.setParentIndex(this, xr)
      }
      $changeAt(rr, Wr) {
        if (void 0 === Wr || null === Wr) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[rr] === Wr) return;
        const or = void 0 !== this.items[rr] ? "object" === typeof Wr ? xr.DELETE_AND_ADD : xr.REPLACE : xr.ADD,
          mr = this.$wireIndex(rr),
          Vr = this[Nr];
        return Vr.change(mr, or), Wr[Nr]?.setParent(this, Vr.root, mr), mr
      }
      $deleteAt(rr, Wr) {
        this[Nr].delete(this.$wireIndex(rr), Wr)
      }
      $setAt(rr, Wr, or) {
        or === xr.ADD && void 0 !== this.items[rr] ? this.items.splice(rr, 0, Wr) : or === xr.DELETE_AND_MOVE ? (this.items.splice(rr, 1), this.items[rr] = Wr) : (rr > this.items.length && (this._needsCompaction = !0), this.items[rr] = Wr)
      }
      clear() {
        const rr = this[zr];
        if (0 === rr.items.length) return;
        const Wr = rr[Nr];
        Wr.forEachChild(((rr, or) => {
          Wr.root?.remove(rr)
        })), Wr.discard(), Wr.operation(xr.CLEAR), rr.items.length = 0, rr.tmpItems.length = 0
      } [pr]() {
        const rr = this[zr] ?? this,
          Wr = rr[Nr];
        if (Wr.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const or = rr.items;
        for (let mr = 0; mr < or.length; mr++) or[mr]?.[pr]?.();
        rr.items.length = 0, rr.tmpItems.length = 0, rr.deletedIndexes.length = 0, Wr.recycle(), rr[dr] = void 0
      }
      concat() {
        return new xm(...this.items.concat(...arguments))
      }
      join(rr) {
        return this.items.join(rr)
      }
      reverse() {
        const rr = this[zr],
          Wr = rr[Nr];
        if (Wr.has() || rr.deletedIndexes.length > 0) {
          const Wr = rr.items.slice().reverse();
          return this.clear(), this.push(...Wr), this
        }
        return Wr.operation(xr.REVERSE), rr.items.reverse(), rr.tmpItems.reverse(), rr.$reindexChildren(0), this
      }
      shift() {
        const rr = this[zr],
          Wr = rr.items;
        if (0 === Wr.length) return;
        const or = rr[Nr],
          mr = rr.deletedIndexes;
        let Vr = 0;
        for (; !0 === mr[Vr];) Vr++;
        const Zr = rr.$isUnsentAdd(Vr);
        return or.delete(Vr, xr.DELETE), Zr ? rr.$cancelAdd(Vr) : mr[Vr] = !0, Wr.shift()
      }
      slice(rr, Wr) {
        const or = new xm;
        return or.push(...this.items.slice(rr, Wr)), or
      }
      sort() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : om;
        const Wr = this[zr];
        Wr.isMovingItems = !0;
        const or = Wr[Nr];
        return Wr.items.sort(rr).forEach(((rr, Wr) => or.change(Wr, xr.REPLACE))), Wr.tmpItems.sort(rr), Wr.$reindexChildren(0), Wr.isMovingItems = !1, this
      }
      splice(rr, Wr) {
        const or = this[zr],
          mr = or[Nr],
          Vr = or.items,
          Zr = or.tmpItems,
          dr = or.deletedIndexes,
          Rr = Vr.length,
          gr = Zr.length;
        for (var Xr = arguments.length, nr = new Array(Xr > 2 ? Xr - 2 : 0), Sr = 2; Sr < Xr; Sr++) nr[Sr - 2] = arguments[Sr];
        const Er = nr.length,
          Br = [];
        for (let xr = 0; xr < gr; xr++) !0 !== dr[xr] && Br.push(xr);
        let Ur;
        if (Rr > rr) {
          void 0 === Wr && (Wr = Rr - rr);
          for (let Vr = rr; Vr < rr + Wr; Vr++) {
            const rr = Br[Vr],
              Wr = or.$isUnsentAdd(rr);
            mr.delete(rr, xr.DELETE), Wr ? (Ur ??= []).push(rr) : dr[rr] = !0
          }
        } else Wr = 0;
        if (Er > 0) {
          const Vr = Br[rr] ?? Rr,
            gr = Math.min(Er, Wr);
          for (let rr = 0; rr < gr; rr++) {
            const Wr = Vr + rr;
            let or;
            const Rr = void 0 !== Ur ? Ur.indexOf(Wr) : -1; - 1 !== Rr ? (Ur.splice(Rr, 1), or = xr.ADD) : or = dr[Wr] ? xr.DELETE_AND_ADD : xr.ADD, mr.indexedOperation(Wr, or), Zr[Wr] = nr[rr], dr[Wr] = !1, nr[rr][Nr]?.setParent(this, mr.root, Wr)
          }
          const Xr = Er - gr;
          if (Xr > 0) {
            const rr = Vr + gr;
            mr.insertAt(rr, Xr);
            for (let Wr = 0; Wr < Xr; Wr++) nr[gr + Wr][Nr]?.setParent(this, mr.root, rr + Wr);
            dr.length > 0 && dr.splice(rr, 0, ...new Array(Xr).fill(!1)), Zr.splice(rr, 0, ...nr.slice(gr)), or.$reindexChildren(rr + Xr)
          }
        }
        if (void 0 !== Ur && Ur.length > 0) {
          for (let rr = Ur.length - 1; rr >= 0; rr--) or.$cancelAdd(Ur[rr], !1);
          or.$reindexChildren(Ur[0])
        }
        return mr.root?.enqueueChangeTree(mr), Vr.splice(rr, Wr, ...nr)
      }
      unshift() {
        const rr = this[zr],
          Wr = rr[Nr];
        Wr.unshift(arguments.length);
        for (let mr = 0; mr < arguments.length; mr++)(mr < 0 || arguments.length <= mr ? void 0 : arguments[mr])?.[Nr]?.setParent(this, Wr.root, mr);
        const or = rr.deletedIndexes;
        return or.length > 0 && or.unshift(...new Array(arguments.length).fill(!1)), rr.tmpItems.unshift(...arguments), rr.$reindexChildren(arguments.length), rr.items.unshift(...arguments)
      }
      indexOf(rr, Wr) {
        return this.items.indexOf(rr, Wr)
      }
      lastIndexOf(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(rr, Wr)
      }
      every(rr, Wr) {
        return this.items.every(rr, Wr)
      }
      some(rr, Wr) {
        return this.items.some(rr, Wr)
      }
      forEach(rr, Wr) {
        return this.items.forEach(rr, Wr)
      }
      map(rr, Wr) {
        return this.items.map(rr, Wr)
      }
      filter(rr, Wr) {
        return this.items.filter(rr, Wr)
      }
      reduce(rr, Wr) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(rr, Wr) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(rr, Wr) {
        return this.items.find(rr, Wr)
      }
      findIndex(rr, Wr) {
        return this.items.findIndex(rr, Wr)
      }
      fill(rr, Wr, or) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(rr, Wr, or) {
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
        return xm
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
      includes(rr, Wr) {
        return this.items.includes(rr, Wr)
      }
      flatMap(rr, Wr) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(rr) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(rr, Wr) {
        const or = this.items.slice();
        return rr < 0 && (rr += this.length), or[rr] = Wr, new xm(...or)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(rr) {
        return this.items.slice().sort(rr)
      }
      toSpliced(rr, Wr) {
        for (var or = arguments.length, mr = new Array(or > 2 ? or - 2 : 0), xr = 2; xr < or; xr++) mr[xr - 2] = arguments[xr];
        const Vr = this.items.slice();
        return Vr.splice.apply(Vr, arguments), Vr
      }
      shuffle() {
        return this.move((rr => {
          let Wr = this.items.length;
          for (; 0 != Wr;) {
            let rr = Math.floor(Math.random() * Wr);
            Wr--, [this[Wr], this[rr]] = [this[rr], this[Wr]]
          }
        }))
      }
      move(rr) {
        return this.isMovingItems = !0, rr(this), this.isMovingItems = !1, this
      } [Sr](rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const or = this[zr] ?? this;
        return Wr || or.deletedIndexes[rr] ? or.items[rr] : or.tmpItems[rr] || or.items[rr]
      } [Er](rr) {
        const Wr = this[zr] ?? this;
        Wr.items[rr] = void 0, Wr._needsCompaction = !0
      } [Dr]() {
        const rr = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, rr), this.deletedIndexes.length = 0)
      } [Kr]() {
        const rr = this[zr] ?? this;
        rr._needsCompaction && (rr._needsCompaction = !1, rr.items = rr.items.filter((rr => void 0 !== rr)))
      } [Br](rr, Wr, or) {
        const mr = this[zr] ?? this,
          xr = mr.items;
        let Vr = !1;
        for (let Zr = 0; Zr < xr.length; Zr++) {
          const dr = xr[Zr];
          rr.has(Zr) ? or(dr) : (Vr = !0, Wr(dr, Zr), mr[Er](Zr))
        }
        Vr && mr[Kr]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((rr => "function" === typeof rr.toJSON ? rr.toJSON() : rr))
      }
      clone(rr) {
        let Wr;
        return rr ? (Wr = new xm, Wr.push(...this.items)) : Wr = new xm(...this.map((rr => rr[Nr] ? rr.clone() : rr))), Wr
      }
    }
    lW("array", {
      constructor: xm
    });
    class Vm {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(rr) {
        const Wr = this.indexByKey[rr];
        return void 0 === Wr ? void 0 : Wr
      }
      assign(rr) {
        const Wr = this.nextIndex++;
        return this.indexByKey[rr] = Wr, this.keyByIndex.set(Wr, rr), Wr
      }
      snapshot(rr, Wr) {
        (this.snapshots ??= new Map).set(rr, Wr)
      }
      forgetSnapshot(rr) {
        this.snapshots?.delete(rr)
      }
      snapshotAt(rr) {
        return this.snapshots?.get(rr)
      }
      setIndex(rr, Wr) {
        this.keyByIndex.set(rr, Wr), this.indexByKey[Wr] = rr
      }
      keyOf(rr) {
        return this.keyByIndex.get(rr)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [rr] of this.snapshots) {
            const Wr = this.keyByIndex.get(rr);
            void 0 !== Wr && (delete this.indexByKey[Wr], this.keyByIndex.delete(rr))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Zm {
      [Nr];
      [dr];
      childType;
      [Ur];
      $items = new Map;
      journal = new Vm;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(rr) {
        (this._stream ??= aW()).maxPerTick = rr
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(rr) {
        (this._stream ??= aW()).priority = rr
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[gr] = to;
      static[Xr] = Po;
      static COLLECTION_KIND = Ho;
      static[nr](rr, Wr, or) {
        if (!or || "string" === typeof rr[Ur]) return !0;
        const mr = rr[Sr](Wr) ?? rr.journal.snapshotAt(Wr);
        return or.isChangeTreeVisible(mr[Nr])
      }
      static is(rr) {
        return void 0 !== rr.map
      }
      constructor(rr) {
        if (Object.defineProperty(this, Nr, {
            value: new ko(this),
            enumerable: !1,
            writable: !0
          }), this[Ur] = void 0, rr)
          if (rr instanceof Map || rr instanceof Zm) rr.forEach(((rr, Wr) => this.set(Wr, rr)));
          else
            for (const Wr in rr) this.set(Wr, rr[Wr])
      }
      static initializeForDecoder() {
        const rr = Object.create(Zm.prototype);
        return rr.$items = new Map, rr.journal = new Vm, rr[Ur] = void 0, co(rr), rr
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Zm
      }
      set(rr, Wr) {
        if (void 0 === Wr || null === Wr) throw new Error(`MapSchema#set('${rr}', ${Wr}): trying to set ${Wr} value on '${rr}'.`);
        "object" === typeof Wr && this[Ur] && Wm(Wr, this[Ur], this, rr), rr = rr.toString();
        const or = this[Nr],
          mr = void 0 !== Wr[Nr],
          Vr = this.journal;
        let Zr, dr = Vr.indexOf(rr);
        if (void 0 !== dr) {
          Zr = xr.REPLACE;
          const or = this.$items.get(rr);
          if (or === Wr) return;
          mr && (Zr = xr.DELETE_AND_ADD, void 0 !== or && or[Nr].root?.remove(or[Nr])), void 0 !== Vr.snapshotAt(dr) && Vr.forgetSnapshot(dr)
        } else dr = Vr.assign(rr), Zr = xr.ADD;
        return this.$items.set(rr, Wr), Zr === xr.ADD && or.isStreamCollection ? void 0 !== or.root && AW(this, or.root, dr) : or.change(dr, Zr), mr && Wr[Nr].setParent(this, or.root, dr), this
      }
      get(rr) {
        return this.$items.get(rr)
      }
      getOrInsert(rr, Wr) {
        return this.$items.has(rr) ? this.$items.get(rr) : (this.set(rr, Wr), Wr)
      }
      getOrInsertComputed(rr, Wr) {
        if (this.$items.has(rr)) return this.$items.get(rr);
        const or = Wr(rr);
        return this.set(rr, or), or
      }
      delete(rr) {
        if (!this.$items.has(rr)) return !1;
        const Wr = this.journal.indexOf(rr),
          or = this.$items.get(rr),
          mr = this[Nr];
        if (mr.isStreamCollection) {
          const xr = mr.root;
          let Vr = !1;
          return void 0 !== xr && (Vr = fW(this, xr, this[dr], Wr)), void 0 !== or?.[Nr] && xr?.remove(or[Nr]), this.$items.delete(rr), Vr || this.journal.snapshot(Wr, or), !0
        }
        return this.journal.snapshot(Wr, or), mr.delete(Wr), this.$items.delete(rr)
      }
      clear() {
        const rr = this[Nr];
        rr.discard(), rr.forEachChild(((Wr, or) => {
          rr.root?.remove(Wr)
        })), this.journal.reset(), this.$items.clear(), rr.operation(xr.CLEAR)
      } [pr]() {
        const rr = this[Nr];
        if (rr.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((rr => rr?.[pr]?.())), this.$items.clear(), this.journal.reset(), rr.recycle(), this[dr] = void 0
      }
      has(rr) {
        return this.$items.has(rr)
      }
      forEach(rr) {
        this.$items.forEach(rr)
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
        this[Nr].pause()
      }
      resumeTracking() {
        this[Nr].resume()
      }
      untracked(rr) {
        return this[Nr].untracked(rr)
      }
      get isTrackingPaused() {
        return this[Nr].paused
      }
      setIndex(rr, Wr) {
        this.journal.setIndex(rr, Wr)
      }
      getIndex(rr) {
        return this.journal.keyOf(rr)
      } [Sr](rr) {
        const Wr = this.journal.keyOf(rr);
        return void 0 !== Wr ? this.$items.get(Wr) : void 0
      } [Er](rr) {
        const Wr = this.journal.keyOf(rr);
        void 0 !== Wr && (this.$items.delete(Wr), this.journal.keyByIndex.delete(rr))
      } [Br](rr, Wr, or) {
        let mr = null;
        if (this.$items.forEach(((xr, Vr) => {
            rr.has(Vr) ? or(xr) : ((mr ??= new Set).add(Vr), Wr(xr, Vr))
          })), null !== mr) {
          mr.forEach((rr => {
            this.$items.delete(rr), delete this.journal.indexByKey[rr]
          }));
          const rr = [];
          this.journal.keyByIndex.forEach(((Wr, or) => {
            mr.has(Wr) && rr.push(or)
          }));
          for (let Wr = 0; Wr < rr.length; Wr++) this.journal.keyByIndex.delete(rr[Wr])
        }
      } [Dr]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(rr) {
        hW(this, rr)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (rr => {
          let [Wr, or] = rr;
          return [Wr, "function" === typeof or.toJSON ? or.toJSON() : or]
        })))
      }
      clone(rr) {
        let Wr;
        return rr ? Wr = Object.assign(new Zm, this) : (Wr = new Zm, this.forEach(((rr, or) => {
          rr[Nr] ? Wr.set(or, rr.clone()) : Wr.set(or, rr)
        }))), Wr
      }
    }
    lW("map", {
      constructor: Zm
    });
    class dm {
      [Nr];
      [dr];
      [Ur];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(rr) {
        (this._stream ??= aW()).maxPerTick = rr
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(rr) {
        (this._stream ??= aW()).priority = rr
      }
      static[gr] = eo;
      static[Xr] = Po;
      static COLLECTION_KIND = Yo;
      static[nr](rr, Wr, or) {
        return !or || "string" === typeof rr[Ur] || or.isChangeTreeVisible((rr[Sr](Wr) ?? rr.deletedItems[Wr])[Nr])
      }
      static is(rr) {
        return void 0 !== rr.collection
      }
      constructor(rr) {
        Object.defineProperty(this, Nr, {
          value: new ko(this),
          enumerable: !1,
          writable: !0
        }), this[Ur] = void 0, rr && rr.forEach((rr => this.add(rr)))
      }
      static initializeForDecoder() {
        const rr = Object.create(dm.prototype);
        return rr.$items = new Map, rr.deletedItems = {}, rr.$refId = 0, rr[Ur] = void 0, co(rr), rr
      }
      add(rr) {
        const Wr = this.$refId++,
          or = this[Nr];
        return this.$items.set(Wr, rr), or.isStreamCollection ? void 0 !== or.root && AW(this, or.root, Wr) : or.change(Wr), void 0 !== rr[Nr] && rr[Nr].setParent(this, or.root, Wr), Wr
      }
      at(rr) {
        const Wr = Array.from(this.$items.keys())[rr];
        return this.$items.get(Wr)
      }
      entries() {
        return this.$items.entries()
      }
      delete(rr) {
        const Wr = this.$items.entries();
        let or, mr;
        for (;
          (mr = Wr.next()) && !mr.done;)
          if (rr === mr.value[1]) {
            or = mr.value[0];
            break
          } if (void 0 === or) return !1;
        const xr = this[Nr];
        if (xr.isStreamCollection) {
          const rr = xr.root,
            Wr = this.$items.get(or);
          return void 0 !== rr && fW(this, rr, this[dr], or), void 0 !== Wr?.[Nr] && rr?.remove(Wr[Nr]), this.deletedItems[or] = Wr, this.$items.delete(or)
        }
        return this.deletedItems[or] = xr.delete(or), this.$items.delete(or)
      }
      clear() {
        const rr = this[Nr];
        rr.discard(), rr.forEachChild(((Wr, or) => {
          rr.root?.remove(Wr)
        })), this.$items.clear(), rr.operation(xr.CLEAR)
      } [pr]() {
        const rr = this[Nr];
        if (rr.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((rr => rr?.[pr]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, rr.recycle(), this[dr] = void 0
      }
      has(rr) {
        return Array.from(this.$items.values()).some((Wr => Wr === rr))
      }
      forEach(rr) {
        this.$items.forEach(((Wr, or, mr) => rr(Wr, or, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Nr].pause()
      }
      resumeTracking() {
        this[Nr].resume()
      }
      untracked(rr) {
        return this[Nr].untracked(rr)
      }
      get isTrackingPaused() {
        return this[Nr].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(rr, Wr) {}
      getIndex(rr) {
        return rr
      } [Sr](rr) {
        return this.$items.get(rr)
      } [Er](rr) {
        this.$items.delete(rr)
      } [Br](rr, Wr, or) {
        let mr = null;
        if (this.$items.forEach(((xr, Vr) => {
            rr.has(Vr) ? or(xr) : ((mr ??= []).push(Vr), Wr(xr, Vr))
          })), null !== mr)
          for (let xr = 0; xr < mr.length; xr++) this[Er](mr[xr])
      } [Dr]() {
        for (const rr in this.deletedItems) delete this.deletedItems[rr]
      }
      _dropView(rr) {
        hW(this, rr)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const rr = [];
        return this.forEach(((Wr, or) => {
          rr.push("function" === typeof Wr.toJSON ? Wr.toJSON() : Wr)
        })), rr
      }
      clone(rr) {
        let Wr;
        return rr ? Wr = Object.assign(new dm, this) : (Wr = new dm, this.forEach((rr => {
          rr[Nr] ? Wr.add(rr.clone()) : Wr.add(rr)
        }))), Wr
      }
    }
    lW("collection", {
      constructor: dm
    });
    class Rm {
      [Nr];
      [dr];
      [Ur];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(rr) {
        (this._stream ??= aW()).maxPerTick = rr
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(rr) {
        (this._stream ??= aW()).priority = rr
      }
      static[gr] = eo;
      static[Xr] = Po;
      static COLLECTION_KIND = To;
      static[nr](rr, Wr, or) {
        return !or || "string" === typeof rr[Ur] || or.isVisible((rr[Sr](Wr) ?? rr.deletedItems[Wr])[Nr])
      }
      static is(rr) {
        return void 0 !== rr.set
      }
      constructor(rr) {
        Object.defineProperty(this, Nr, {
          value: new ko(this),
          enumerable: !1,
          writable: !0
        }), this[Ur] = void 0, rr && rr.forEach((rr => this.add(rr)))
      }
      static initializeForDecoder() {
        const rr = Object.create(Rm.prototype);
        return rr.$items = new Map, rr.deletedItems = {}, rr.$refId = 0, rr[Ur] = void 0, co(rr), rr
      }
      add(rr) {
        if (this.has(rr)) return !1;
        const Wr = this.$refId++,
          or = this[Nr];
        return this.$items.set(Wr, rr), or.isStreamCollection ? void 0 !== or.root && AW(this, or.root, Wr) : or.change(Wr, xr.ADD), void 0 !== rr[Nr] && rr[Nr].setParent(this, or.root, Wr), Wr
      }
      entries() {
        return this.$items.entries()
      }
      delete(rr) {
        const Wr = this.$items.entries();
        let or, mr;
        for (;
          (mr = Wr.next()) && !mr.done;)
          if (rr === mr.value[1]) {
            or = mr.value[0];
            break
          } if (void 0 === or) return !1;
        const xr = this[Nr];
        if (xr.isStreamCollection) {
          const rr = xr.root,
            Wr = this.$items.get(or);
          return void 0 !== rr && fW(this, rr, this[dr], or), void 0 !== Wr?.[Nr] && rr?.remove(Wr[Nr]), this.deletedItems[or] = Wr, this.$items.delete(or)
        }
        return this.deletedItems[or] = xr.delete(or), this.$items.delete(or)
      }
      clear() {
        const rr = this[Nr];
        rr.discard(), this.$items.clear(), rr.operation(xr.CLEAR)
      } [pr]() {
        const rr = this[Nr];
        if (rr.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((rr => rr?.[pr]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, rr.recycle(), this[dr] = void 0
      }
      has(rr) {
        const Wr = this.$items.values();
        let or, mr = !1;
        for (;
          (or = Wr.next()) && !or.done;)
          if (rr === or.value) {
            mr = !0;
            break
          } return mr
      }
      forEach(rr) {
        this.$items.forEach(((Wr, or, mr) => rr(Wr, or, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Nr].pause()
      }
      resumeTracking() {
        this[Nr].resume()
      }
      untracked(rr) {
        return this[Nr].untracked(rr)
      }
      get isTrackingPaused() {
        return this[Nr].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(rr, Wr) {}
      getIndex(rr) {
        return rr
      } [Sr](rr) {
        return this.$items.get(rr)
      } [Er](rr) {
        this.$items.delete(rr)
      } [Br](rr, Wr, or) {
        let mr = null;
        if (this.$items.forEach(((xr, Vr) => {
            rr.has(Vr) ? or(xr) : ((mr ??= []).push(Vr), Wr(xr, Vr))
          })), null !== mr)
          for (let xr = 0; xr < mr.length; xr++) this[Er](mr[xr])
      } [Dr]() {
        for (const rr in this.deletedItems) delete this.deletedItems[rr]
      }
      _dropView(rr) {
        hW(this, rr)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const rr = [];
        return this.forEach(((Wr, or) => {
          rr.push("function" === typeof Wr.toJSON ? Wr.toJSON() : Wr)
        })), rr
      }
      clone(rr) {
        let Wr;
        return rr ? Wr = Object.assign(new Rm, this) : (Wr = new Rm, this.forEach((rr => {
          rr[Nr] ? Wr.add(rr.clone()) : Wr.add(rr)
        }))), Wr
      }
    }
    lW("set", {
      constructor: Rm
    });
    class gm {
      [Nr];
      [dr];
      [Ur];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(rr) {
        (this._stream ??= aW()).maxPerTick = rr
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(rr) {
        (this._stream ??= aW()).priority = rr
      }
      static $isStream = !0;
      static[gr] = eo;
      static[Xr] = Po;
      static COLLECTION_KIND = so;
      static[nr](rr, Wr, or) {
        if (!or) return !0;
        const mr = rr[Sr](Wr);
        return void 0 !== mr && or.isVisible(mr[Nr])
      }
      static is(rr) {
        return rr && void 0 !== rr.stream
      }
      constructor() {
        Object.defineProperty(this, Nr, {
          value: new ko(this),
          enumerable: !1,
          writable: !0
        }), this[Ur] = void 0
      }
      static initializeForDecoder() {
        const rr = Object.create(gm.prototype);
        return rr.$items = new Map, rr.$nextPosition = 0, rr._itemIndex = new Map, rr[Ur] = void 0, co(rr), rr
      }
      add(rr) {
        if (this._itemIndex.has(rr)) return -1;
        const Wr = this.$nextPosition++;
        this.$items.set(Wr, rr), this._itemIndex.set(rr, Wr);
        const or = this[Nr].root;
        return void 0 !== rr[Nr] && rr[Nr].setParent(this, or, Wr), void 0 !== or && AW(this, or, Wr), Wr
      }
      remove(rr) {
        const Wr = this._itemIndex.get(rr);
        if (void 0 === Wr) return !1;
        this._itemIndex.delete(rr), this.$items.delete(Wr);
        const or = this[Nr].root;
        return void 0 !== or && (fW(this, or, this[dr], Wr), void 0 !== rr[Nr] && or.remove(rr[Nr])), !0
      }
      has(rr) {
        return this._itemIndex.has(rr)
      }
      clear() {
        const rr = this[Nr].root;
        if (void 0 !== rr) {
          ! function(rr, Wr, or) {
            const mr = rr._stream;
            if (void 0 !== mr) {
              mr.broadcastPending.clear();
              for (const rr of mr.sentBroadcast) mr.broadcastDeletes.add(rr);
              mr.sentBroadcast.clear(), Wr.forEachActiveView((rr => {
                mr.pendingByView.get(rr.id)?.clear();
                const Wr = mr.sentByView.get(rr.id);
                if (void 0 !== Wr && Wr.size > 0) {
                  let mr = rr.changes.get(or);
                  void 0 === mr && (mr = new Map, rr.changes.set(or, mr));
                  for (const rr of Wr) mr.set(rr, xr.DELETE);
                  Wr.clear()
                }
              }))
            }
          }(this, rr, this[dr]);
          for (const Wr of this.$items.values()) void 0 !== Wr[Nr] && rr.remove(Wr[Nr])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(rr) {
        for (const [Wr, or] of this.$items) rr(or, Wr, this)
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
      setIndex(rr, Wr) {}
      getIndex(rr) {
        return rr
      } [Sr](rr) {
        return this.$items.get(rr)
      } [Er](rr) {
        const Wr = this.$items.get(rr);
        void 0 !== Wr && (this._itemIndex.delete(Wr), this.$items.delete(rr))
      } [Br]() {} [Dr]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const rr = [];
        return this.forEach((Wr => {
          rr.push("function" === typeof Wr?.toJSON ? Wr.toJSON() : Wr)
        })), rr
      }
      clone(rr) {
        if (rr) {
          return Object.assign(new gm, this)
        }
        const Wr = new gm;
        return Wr.maxPerTick = this.maxPerTick, this.forEach((rr => {
          Wr.add("function" === typeof rr?.clone ? rr.clone() : rr)
        })), Wr
      }
      _dropView(rr) {
        hW(this, rr)
      }
      _unregister() {}
    }
    lW("stream", {
      constructor: gm
    });
    class Xm {
      [lr] = !0;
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
      constructor(rr) {
        this._type = rr
      }
      default (rr) {
        return this._default = rr, this._hasDefault = !0, this
      }
      view(rr) {
        return this._view = rr ?? -1, this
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
        const rr = this._type;
        if (rr && "object" === typeof rr && void 0 !== rr.array) throw new Error(FW);
        return this._stream = !0, this
      }
      priority(rr) {
        return this._streamPriority = rr, this
      }
      deprecated() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = rr, this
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

    function nm(rr) {
      return null != rr && !0 === rr[lr]
    }

    function Sm(rr) {
      return () => new Xm(rr)
    }

    function Em(rr) {
      if (nm(rr)) {
        const Wr = rr._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Wr?`use the type name instead: t.array("${Wr}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return rr
    }

    function Bm(rr) {
      return new Xm({
        quantized: bW(rr)
      })
    }
    const Nm = Object.freeze({
        string: Sm("string"),
        number: Sm("number"),
        boolean: Sm("boolean"),
        int8: Sm("int8"),
        uint8: Sm("uint8"),
        int16: Sm("int16"),
        uint16: Sm("uint16"),
        int32: Sm("int32"),
        uint32: Sm("uint32"),
        int64: Sm("int64"),
        uint64: Sm("uint64"),
        float32: Sm("float32"),
        float64: Sm("float64"),
        bigint64: Sm("bigint64"),
        biguint64: Sm("biguint64"),
        ref: rr => new Xm(rr),
        array: rr => new Xm({
          array: Em(rr)
        }),
        map: rr => new Xm({
          map: Em(rr)
        }),
        set: rr => new Xm({
          set: Em(rr)
        }),
        collection: rr => new Xm({
          collection: Em(rr)
        }),
        stream: rr => {
          const Wr = new Xm({
            stream: Em(rr)
          });
          return Wr._stream = !0, Wr
        },
        quantized: Bm,
        angle: rr => Bm({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: rr?.bits ?? 16
        })
      }),
      Um = -1;

    function zm(rr) {
      return vW.register(rr), rr
    }

    function Dm() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Um;
      return function(Wr, or) {
        const mr = YW.initialize(Wr.constructor);
        YW.setTag(mr, or, rr)
      }
    }

    function pm(rr, Wr) {
      const or = YW.initialize(rr.constructor);
      YW.setUnreliable(or, Wr)
    }

    function Km(rr, Wr) {
      const or = YW.initialize(rr.constructor);
      YW.setPatchOnly(or, Wr)
    }

    function Lm(rr, Wr) {
      const or = YW.initialize(rr.constructor);
      YW.setFullStateOnly(or, Wr)
    }

    function lm(rr, Wr) {
      return function(or, mr) {
        const xr = or.constructor;
        if (!rr) throw new Error(`${xr.name}: @type() reference provided for "${mr}" is undefined. Make sure you don't have any circular dependencies.`);
        rr = JW(rr, `${xr.name}.${mr}`), vW.register(xr);
        const Vr = Object.getPrototypeOf(xr)[Symbol.metadata],
          Zr = YW.initialize(xr);
        let dr = Zr[mr];
        if (void 0 !== Zr[dr]) {
          if (Zr[dr].deprecated) return;
          if (void 0 !== Zr[dr].type) {
            const rr = new Error(`@colyseus/schema: Duplicate '${mr}' definition on '${xr.name}'.\nCheck @type() annotation`);
            throw new Error(`${rr.message} ${rr.stack.split("\n")[4].trim()}`)
          }
        } else dr = Zr[Cr] ?? (Vr && Vr[Cr]) ?? -1, dr++;
        if (Wr && Wr.manual) YW.addField(Zr, dr, mr, rr, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Wr,
            childType: or
          } = MW(rr);
          YW.addField(Zr, dr, mr, rr, Fm(mr, dr, or, Wr))
        }
        Zr[Qr][mr] && Object.defineProperty(or, mr, Zr[Qr][mr]), ("string" === typeof rr || GW(rr)) && (Zr[ar] || Object.defineProperty(Zr, ar, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), Zr[ar][dr] = "string" === typeof rr ? WW[rr] : IW(rr.quantized))
      }
    }
    const Qm = {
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

    function Fm(rr, Wr, or, mr) {
      let Vr;
      return Vr = mr ? function(rr, Wr, or, mr) {
        const Vr = mr.constructor === xm,
          Zr = mr.constructor === Zm;
        return function(rr) {
          const mr = this[Lr],
            dr = mr[Wr];
          if (rr !== dr) {
            if (void 0 !== rr && null !== rr) {
              if (!Vr || rr instanceof xm)
                if (!Zr || rr instanceof Zm) rr[Ur] = or;
                else {
                  const Wr = new Zm;
                  if (Wr[Ur] = or, rr instanceof Map) rr.forEach(((rr, or) => Wr.set(or, rr)));
                  else
                    for (const or in rr) Wr.set(or, rr[or]);
                  rr = Wr
                }
              else {
                const Wr = new xm;
                Wr[Ur] = or, Wr.push(...rr), rr = Wr
              }
              const mr = this[Nr],
                gr = this.constructor;
              void 0 !== dr && null !== dr && dr[Nr] ? (mr.root?.remove(dr[Nr]), gr[Rr](mr, Wr, xr.DELETE_AND_ADD)) : gr[Rr](mr, Wr, xr.ADD), rr[Nr]?.setParent(this, mr.root, Wr)
            } else void 0 !== dr && null !== dr && this[Nr].delete(Wr);
            mr[Wr] = rr
          }
        }
      }(0, Wr, or, mr) : "string" === typeof or ? function(rr, Wr, or) {
        const mr = Qm[or],
          Vr = "string" === or,
          Zr = "boolean" === or;
        return function(or) {
          const dr = this[Lr],
            gr = dr[Wr];
          if (or !== gr) {
            if (void 0 !== or && null !== or) {
              if (!Zr && void 0 !== mr && typeof or !== mr && (!Vr || null !== or)) {
                const Wr = or && or.constructor ? ` (${or.constructor.name})` : "";
                throw new rm(`a '${mr}' was expected, but '${JSON.stringify(or)}'${Wr} was provided in ${this.constructor.name}#${rr}`)
              }
              this.constructor[Rr](this[Nr], Wr, xr.ADD)
            } else void 0 !== gr && null !== gr && this[Nr].delete(Wr);
            dr[Wr] = or
          }
        }
      }(rr, Wr, or) : GW(or) ? function(rr, Wr, or) {
        return function(mr) {
          const Vr = this[Lr],
            Zr = Vr[Wr];
          if (void 0 !== mr && null !== mr) {
            if ("number" !== typeof mr) throw new rm(`a 'number' was expected, but '${JSON.stringify(mr)}' was provided in ${this.constructor.name}#${rr}`);
            if ((mr = eW(or, tW(or, mr))) === Zr) return;
            this.constructor[Rr](this[Nr], Wr, xr.ADD)
          } else {
            if (mr === Zr) return;
            void 0 !== Zr && null !== Zr && this[Nr].delete(Wr)
          }
          Vr[Wr] = mr
        }
      }(rr, Wr, or.quantized) : function(rr, Wr, or) {
        return function(mr) {
          const Vr = this[Lr],
            Zr = Vr[Wr];
          if (mr !== Zr) {
            if (void 0 !== mr && null !== mr) {
              Wm(mr, or, this, rr);
              const Vr = this[Nr],
                dr = this.constructor;
              void 0 !== Zr && null !== Zr && Zr[Nr] ? (Vr.root?.remove(Zr[Nr]), dr[Rr](Vr, Wr, xr.DELETE_AND_ADD)) : dr[Rr](Vr, Wr, xr.ADD), mr[Nr]?.setParent(this, Vr.root, Wr)
            } else void 0 !== Zr && null !== Zr && this[Nr].delete(Wr);
            Vr[Wr] = mr
          }
        }
      }(rr, Wr, or), {
        get: function() {
          return this[Lr][Wr]
        },
        set: Vr,
        enumerable: !0,
        configurable: !0
      }
    }

    function am() {
      let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Wr, or) {
        const mr = YW.initialize(Wr.constructor);
        YW.setDeprecated(mr, or), rr && (mr[Qr] ??= {}, mr[Qr][or] = {
          get: function() {
            throw new Error(`${or} is deprecated.`)
          },
          set: function(rr) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Wr, or, mr[Qr][or]))
      }
    }
    let Cm = !1;

    function Am(rr, Wr, or) {
      Cm || (Cm = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let mr in Wr) lm(Wr[mr], or)(rr.prototype, mr);
      return rr
    }

    function fm(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Om;
      if (null == rr || "object" !== typeof rr) throw new Error(`schema(): first argument must be a fields object (got ${typeof rr}).`);
      const mr = {},
        xr = {},
        Vr = {},
        Zr = {},
        dr = (rr, Wr) => {
          if (Wr.hasDefault)((rr, Wr) => {
            "function" === typeof Wr ? Zr[rr] = Wr : Wr && "function" === typeof Wr.clone ? Zr[rr] = () => Wr.clone() : Vr[rr] = Wr
          })(rr, Wr.default);
          else if (!Wr.optional) {
            const or = function(rr) {
              if (rr && "object" === typeof rr) {
                if (void 0 !== rr.array) return () => new xm;
                if (void 0 !== rr.map) return () => new Zm;
                if (void 0 !== rr.set) return () => new Rm;
                if (void 0 !== rr.collection) return () => new dm;
                if (void 0 !== rr.stream) return () => new gm
              } else if ("function" === typeof rr && Om.is(rr) && (!rr.prototype.initialize || 0 === rr.prototype.initialize.length)) return () => new rr
            }(Wr.type);
            or && (Zr[rr] = or)
          }
        },
        Rr = {},
        gr = [],
        Xr = [],
        nr = {},
        Sr = [],
        Er = [],
        Br = {},
        Nr = [];
      for (const Lr in rr) {
        const or = rr[Lr],
          Vr = `schema(${Wr?`'${Wr}'`:""}): field '${Lr}'`;
        if (nm(or)) {
          const rr = or.toDefinition();
          if (rr.noSync) {
            if (void 0 !== rr.view || rr.unreliable || rr.patchOnly || rr.fullStateOnly || rr.stream) throw new Error(`${Vr} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            dr(Lr, rr);
            continue
          }
          if (rr.patchOnly && rr.fullStateOnly) throw new Error(`${Vr} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Wr = JW(rr.type, Vr);
          if ("function" === typeof Wr && !Om.is(Wr)) throw new Error(`${Vr} is a synced ref to non-Schema class '${Wr.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          mr[Lr] = Wr, void 0 !== rr.view && (Rr[Lr] = rr.view), rr.unreliable && gr.push(Lr), rr.patchOnly && Xr.push(Lr), rr.deprecated && (nr[Lr] = rr.deprecatedThrows), rr.fullStateOnly && Sr.push(Lr), rr.stream && Er.push(Lr), void 0 !== rr.streamPriority && (Br[Lr] = rr.streamPriority), rr.optional && Nr.push(Lr), dr(Lr, rr)
        } else {
          if ("function" !== typeof or) throw new Error(`${Vr} must be a t.* builder, Schema subclass, or method (got ${typeof or}).`);
          Om.is(or) ? (mr[Lr] = or, or.prototype.initialize && 0 !== or.prototype.initialize.length || (Zr[Lr] = () => new or)) : xr[Lr] = or
        }
      }
      const Ur = rr => {
          for (const Wr in Vr) rr[Wr] = Vr[Wr];
          for (const Wr in Zr) rr[Wr] = Zr[Wr]()
        },
        zr = () => {
          const rr = {};
          return Ur(rr), rr
        },
        Dr = "function" === typeof xr.initialize,
        pr = xr.initialize ?? or._initialize,
        Kr = class extends or {
          constructor() {
            for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
            const xr = Wr[0];
            void 0 === xr ? (super(), Ur(this)) : super(Object.assign(zr(), Dr ? (rr => {
              const Wr = Object.keys(mr),
                or = {};
              for (const mr in rr) Wr.includes(mr) || (or[mr] = rr[mr]);
              return or
            })(xr) : xr)), pr && new.target === Kr && pr.apply(this, Wr)
          }
        };
      Wr && Object.defineProperty(Kr, "name", {
        value: Wr
      }), YW.setFields(Kr, mr), Kr._getDefaultValues = zr, Kr._initialize = pr, Object.assign(Kr.prototype, xr);
      for (const Lr in Rr) Dm(Rr[Lr])(Kr.prototype, Lr);
      for (const Lr of gr) pm(Kr.prototype, Lr);
      for (const Lr of Xr) Km(Kr.prototype, Lr);
      for (const Lr in nr) am(nr[Lr])(Kr.prototype, Lr);
      if (Sr.length > 0 || Er.length > 0) {
        const rr = Kr[Symbol.metadata];
        for (const Wr of Sr) YW.setFullStateOnly(rr, Wr);
        for (const Wr of Er) YW.setStream(rr, Wr);
        for (const Wr in Br) YW.setStreamPriority(rr, Wr, Br[Wr])
      }
      if (Nr.length > 0) {
        const rr = Kr[Symbol.metadata];
        for (const Wr of Nr) rr[rr[Wr]].optional = !0
      }
      return Kr.extend = (rr, Wr) => fm(rr, Wr, Kr), Kr
    }

    function wm(rr) {
      const Wr = rr[Nr].root,
        or = {
          ops: {},
          refs: []
        };
      let mr = Wr.changes.next;
      for (; mr;) {
        const rr = mr.changeTree;
        void 0 !== rr ? (or.refs.push(`refId#${rr.ref[dr]}`), rr.forEach(((rr, Wr) => {
          if (rr < 0 || !Wr) return;
          const mr = xr[Wr];
          or.ops[mr] || (or.ops[mr] = 0), or.ops[mr]++
        })), mr = mr.next) : mr = mr.next
      }
      return or
    }
    class Om {
      static[gr] = Go;
      static[Xr] = io;
      [dr];
      [Lr];
      static initialize(rr) {
        Object.defineProperty(rr, Nr, {
          value: new ko(rr),
          enumerable: !1,
          writable: !0
        }), rr[Lr] = []
      }
      static initializeForDecoder() {
        const rr = Object.create(this.prototype);
        return co(rr), rr[Lr] = [], rr
      }
      static reset(rr) {
        const Wr = rr?.[Nr];
        if (void 0 === Wr || "function" !== typeof Wr.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Wr.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${rr.constructor.name}) with multiple parents.`);
        rr[pr]()
      } [pr]() {
        const rr = this.constructor[Symbol.metadata],
          Wr = rr?.[Ar] ?? [],
          or = this[Lr];
        for (let mr = 0; mr < Wr.length; mr++) {
          const rr = or[Wr[mr]];
          rr?.[pr]?.()
        }
        this[Nr].recycle(), this[dr] = void 0
      }
      static is(rr) {
        const Wr = rr[Symbol.metadata];
        return "object" === typeof Wr && null !== Wr
      }
      static isSchema(rr) {
        return "function" === typeof rr?.assign
      }
      static[Rr](rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xr.ADD;
        rr.change(Wr, or)
      }
      static[nr](rr, Wr, or) {
        const mr = rr.constructor[Symbol.metadata],
          xr = mr[Wr]?.tag;
        return void 0 === or ? void 0 === xr : void 0 === xr || (xr === Um ? or.isChangeTreeVisible(rr[Nr]) : or.hasTagOnTree(rr[Nr], xr))
      }
      constructor(rr) {
        Om.initialize(this), rr && Om.assignProps(this, rr)
      }
      assign(rr) {
        return Om.assignProps(this, rr), this
      }
      static assignProps(rr, Wr) {
        const or = rr.constructor[Symbol.metadata];
        if (or && void 0 !== or[Cr])
          for (let xr = 0; xr <= or[Cr]; xr++) {
            const mr = or[xr];
            if (!mr) continue;
            const Vr = Wr[mr.name];
            void 0 !== Vr && (rr[mr.name] = Vr)
          }
        const mr = Object.keys(Wr);
        for (let xr = 0; xr < mr.length; xr++) {
          const Vr = mr[xr];
          or && void 0 !== or[Vr] || (rr[Vr] = Wr[Vr])
        }
      }
      restore(rr) {
        const Wr = this.constructor[Symbol.metadata];
        for (const or in Wr) {
          const mr = Wr[or],
            xr = mr.name,
            Vr = mr.type,
            Zr = rr[xr];
          if (void 0 !== Zr && null !== Zr)
            if ("string" === typeof Vr) this[xr] = Zr;
            else if (Om.is(Vr)) {
            const rr = new Vr;
            rr.restore(Zr), this[xr] = rr
          } else if ("object" === typeof Vr) {
            const rr = Object.keys(Vr)[0],
              Wr = Vr[rr];
            if ("map" === rr) {
              const rr = this[xr];
              for (const or in Zr)
                if (Om.is(Wr)) {
                  const mr = new Wr;
                  mr.restore(Zr[or]), rr.set(or, mr)
                } else rr.set(or, Zr[or])
            } else if ("array" === rr) {
              const rr = this[xr];
              for (let or = 0; or < Zr.length; or++)
                if (Om.is(Wr)) {
                  const mr = new Wr;
                  mr.restore(Zr[or]), rr.push(mr)
                } else rr.push(Zr[or])
            }
          }
        }
        return this
      }
      setDirty(rr, Wr) {
        const or = this.constructor[Symbol.metadata];
        this[Nr].change(or[or[rr]].index, Wr)
      }
      pauseTracking() {
        this[Nr].pause()
      }
      resumeTracking() {
        this[Nr].resume()
      }
      untracked(rr) {
        return this[Nr].untracked(rr)
      }
      get isTrackingPaused() {
        return this[Nr].paused
      }
      clone() {
        const rr = Object.create(this.constructor.prototype);
        Om.initialize(rr);
        const Wr = this.constructor[Symbol.metadata];
        for (const or in Wr) {
          const mr = Wr[or].name;
          "object" === typeof this[mr] && "function" === typeof this[mr]?.clone ? rr[mr] = this[mr].clone() : rr[mr] = this[mr]
        }
        return rr
      }
      toJSON() {
        const rr = {},
          Wr = this.constructor[Symbol.metadata];
        for (const or in Wr) {
          const mr = Wr[or],
            xr = mr.name;
          mr.deprecated || null === this[xr] || "undefined" === typeof this[xr] || (rr[xr] = "function" === typeof this[xr].toJSON ? this[xr].toJSON() : this[xr])
        }
        return rr
      }
      discardAllChanges() {
        this[Nr].discardAll()
      } [Sr](rr) {
        return this[this.constructor[Symbol.metadata][rr].name]
      } [Er](rr) {
        this[this.constructor[Symbol.metadata][rr].name] = void 0
      }
      static debugRefIds(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          mr = arguments.length > 3 ? arguments[3] : void 0,
          xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Vr = Wr ? ` - ${JSON.stringify(rr.toJSON())}` : "",
          Zr = rr[Nr],
          Rr = rr[dr],
          gr = mr ? mr.root.refCount[Rr] : Zr.refCount,
          Xr = gr > 1 ? ` [\xd7${gr}]` : "";
        let nr = `${function(rr){return new Array(rr).fill(0).map(((Wr,or)=>or===rr-1?"\u2514\u2500 ":"   ")).join("")}(or)}${xr}${rr.constructor.name} (refId: ${Rr})${Xr}${Vr}\n`;
        return Zr.forEachChild(((xr, Vr) => {
          let Zr = Vr;
          "number" === typeof Vr && rr.$indexes && (Zr = rr.$indexes.get(Vr) ?? Vr);
          const dr = void 0 !== rr.forEach && void 0 !== Zr ? `["${Zr}"]: ` : "";
          nr += this.debugRefIds(xr.ref, Wr, or + 1, mr, dr)
        })), nr
      }
      static debugRefIdEncodingOrder(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const or = [],
          mr = rr[Nr];
        if ("changes" === Wr) {
          let rr = mr.root.changes?.next;
          for (; rr;) rr.changeTree && or.push(rr.changeTree.ref[dr]), rr = rr.next;
          return or
        }
        const xr = "allFilteredChanges" === Wr,
          Vr = new Set,
          Zr = rr => {
            Vr.has(rr) || (Vr.add(rr), rr.isFiltered === xr && or.push(rr.ref[dr]), rr.forEachChild(((rr, Wr) => Zr(rr))))
          };
        return Zr(mr), or
      }
      static debugRefIdsFromDecoder(rr) {
        return this.debugRefIds(rr.state, !1, 0, rr)
      }
      static debugChanges(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const or = rr[Nr],
          mr = Wr ? "allChanges" : "changes";
        let Vr = `${rr.constructor.name} (${rr[dr]}) -> .${mr}:\n`;
        return Wr ? or.forEachLive((rr => {
          Vr += `- [${rr}]: ADD (${JSON.stringify(or.getValue(Number(rr),!0))})\n`
        })) : or.forEach(((rr, Wr) => {
          rr < 0 || !Wr || (Vr += `- [${rr}]: ${xr[Wr]} (${JSON.stringify(or.getValue(Number(rr),!1))})\n`)
        })), Vr
      }
    }
    Vr(Om);
    const km = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class hm {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const rr = {};
        for (const Wr in this.changeTrees) rr[Wr] = this.changeTrees[Wr].refCount;
        return rr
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
      enqueueFilterRefresh(rr) {
        this.types.hasFilters && (rr.flags & wo || (rr.flags |= wo, this.pendingFilterRefresh.push(rr)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(rr) {
        this._freeViewIds.push(rr)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(rr) {
        this.activeViews.set(rr.id, new WeakRef(rr))
      }
      unregisterView(rr) {
        this.activeViews.delete(rr.id);
        const Wr = rr.id;
        for (const or of this.streamTrees) or._dropView(Wr)
      }
      forEachActiveView(rr) {
        for (const [Wr, or] of this.activeViews) {
          const mr = or.deref();
          if (void 0 !== mr) rr(mr);
          else {
            this.activeViews.delete(Wr);
            for (const rr of this.streamTrees) rr._dropView(Wr)
          }
        }
      }
      registerStream(rr) {
        this.streamTrees.add(rr)
      }
      unregisterStream(rr) {
        this.streamTrees.delete(rr)
      }
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = rr, this.nextUniqueId = Wr
      }
      add(rr) {
        const Wr = rr.ref;
        void 0 === Wr[dr] && (km.value = this.nextUniqueId++, Object.defineProperty(Wr, dr, km));
        const or = Wr[dr],
          mr = void 0 === this.changeTrees[or];
        mr && (this.changeTrees[or] = rr), rr.needsRestage && (rr.needsRestage = !1, rr.forEachLiveWithCtx(rr, oo));
        const xr = mr ? 0 : rr.refCount;
        return rr.refCount = xr + 1, xr > 0 && this.enqueueFilterRefresh(rr), mr
      }
      remove(rr) {
        const Wr = rr.refCount - 1;
        if (Wr <= 0) {
          if (rr.root = void 0, delete this.changeTrees[rr.ref[dr]], rr.isStreamCollection) {
            const Wr = rr.ref;
            Wr._unregister?.(), this.unregisterStream(Wr)
          }
          this.removeFromQueue(rr), this.removeFromUnreliableQueue(rr), rr.refCount = 0, rr.needsRestage = !0, rr.forEachChild(((Wr, or) => {
            Wr.removeParent(rr.ref) && (void 0 === Wr.parentRef || Wr.refCount > 0 ? this.remove(Wr) : this.moveNextToParent(Wr))
          }))
        } else rr.refCount = Wr, this.enqueueFilterRefresh(rr), this.recursivelyMoveNextToParent(rr);
        return Wr
      }
      recursivelyMoveNextToParent(rr) {
        this.moveNextToParent(rr), rr.forEachChild(((rr, Wr) => this.recursivelyMoveNextToParent(rr)))
      }
      moveNextToParent(rr) {
        rr.changesNode && this._moveNextToParentInList(this.changes, rr, rr.changesNode, "changesNode"), rr.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, rr, rr.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(rr, Wr, or, mr) {
        const xr = Wr.parent;
        if (!xr || !xr[Nr]) return;
        const Vr = xr[Nr][mr];
        Vr && Vr !== or && (or.position > Vr.position || (or.prev ? or.prev.next = or.next : rr.next = or.next, or.next ? or.next.prev = or.prev : rr.tail = or.prev, or.prev = rr.tail, or.next = void 0, rr.tail.next = or, rr.tail = or, or.position = rr.nextPosition++))
      }
      enqueueChangeTree(rr) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.changesNode) || (rr.changesNode = this._appendToList(this.changes, rr))
      }
      enqueueUnreliable(rr) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.unreliableChangesNode) || (rr.unreliableChangesNode = this._appendToList(this.unreliableChanges, rr))
      }
      _appendToList(rr, Wr) {
        const or = this._nodePool;
        let mr;
        return or.length > 0 ? (mr = or.pop(), mr.changeTree = Wr, mr.next = void 0, mr.prev = void 0) : mr = {
          changeTree: Wr,
          next: void 0,
          prev: void 0,
          position: 0
        }, rr.next ? (mr.prev = rr.tail, rr.tail.next = mr, rr.tail = mr) : (rr.nextPosition = 0, rr.next = mr, rr.tail = mr), mr.position = rr.nextPosition++, mr
      }
      releaseNode(rr) {
        rr.changeTree = void 0, rr.prev = void 0, rr.next = void 0, this._nodePool.push(rr)
      }
      removeFromQueue(rr) {
        return this._removeNode(this.changes, rr, rr.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(rr) {
        return this._removeNode(this.unreliableChanges, rr, rr.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(rr, Wr, or, mr) {
        return !(!or || or.changeTree !== Wr) && (or.prev ? or.prev.next = or.next : rr.next = or.next, or.next ? or.next.prev = or.prev : rr.tail = or.prev, Wr[mr] = void 0, this.releaseNode(or), !0)
      }
    }

    function cm(rr, Wr) {
      if (-1 === Wr || Wr >= rr.length) return !1;
      const or = rr.length - 1;
      for (let mr = Wr; mr < or; mr++) rr[mr] = rr[mr + 1];
      return rr.length = or, !0
    }

    function bm(rr, Wr, or) {
      const mr = ~or,
        xr = rr.changeTrees;
      for (const Vr in xr) {
        const rr = xr[Vr],
          or = rr.visibleViews;
        void 0 !== or && Wr < or.length && (or[Wr] &= mr);
        const Zr = rr.subscribedViews;
        void 0 !== Zr && Wr < Zr.length && (Zr[Wr] &= mr);
        const dr = rr.tagViews;
        void 0 !== dr && dr.forEach((rr => {
          Wr < rr.length && (rr[Wr] &= mr)
        }))
      }
    }
    const Gm = new FinalizationRegistry((rr => {
      let {
        root: Wr,
        id: or,
        slot: mr,
        bit: xr
      } = rr;
      bm(Wr, mr, xr), Wr.activeViews.delete(or);
      for (const Vr of Wr.streamTrees) Vr._dropView(or);
      Wr.releaseViewId(or)
    }));

    function tm(rr) {
      if (void 0 === rr) return "undefined";
      if (null === rr) return "null";
      const Wr = typeof rr;
      return "string" === Wr ? JSON.stringify(rr.length > 30 ? `${rr.slice(0,30)}\u2026` : rr) : "object" !== Wr && "function" !== Wr ? `${Wr} ${String(rr)}` : Array.isArray(rr) ? `Array(${rr.length})` : rr.constructor?.name ?? "Object"
    }
    class em {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = rr, rr && (this.items = [])
      }
      _bindRoot(rr) {
        void 0 === this._root && (this._root = rr, this.id = rr.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), rr.registerView(this), Gm.register(this, {
          root: rr,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), bm(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Gm.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(rr) {
        const Wr = rr.visibleViews,
          or = this._slot;
        return void 0 !== Wr && or < Wr.length && 0 !== (Wr[or] & this._bit)
      }
      markVisible(rr) {
        const Wr = this._slot;
        let or = rr.visibleViews;
        for (void 0 === or && (or = rr.visibleViews = []); or.length <= Wr;) or.push(0);
        or[Wr] |= this._bit
      }
      unmarkVisible(rr) {
        const Wr = rr.visibleViews;
        if (void 0 === Wr) return;
        const or = this._slot;
        or < Wr.length && (Wr[or] &= ~this._bit)
      }
      isSubscribed(rr) {
        const Wr = rr.subscribedViews,
          or = this._slot;
        return void 0 !== Wr && or < Wr.length && 0 !== (Wr[or] & this._bit)
      }
      _setSubscribed(rr) {
        const Wr = this._slot;
        let or = rr.subscribedViews;
        for (void 0 === or && (or = rr.subscribedViews = []); or.length <= Wr;) or.push(0);
        or[Wr] |= this._bit
      }
      _clearSubscribed(rr) {
        const Wr = rr.subscribedViews;
        if (void 0 === Wr) return;
        const or = this._slot;
        or < Wr.length && (Wr[or] &= ~this._bit)
      }
      hasTagOnTree(rr, Wr) {
        const or = rr.tagViews;
        if (void 0 === or) return !1;
        const mr = this._slot,
          xr = this._bit;
        for (let Vr = Wr; 0 !== Vr; Vr &= Vr - 1) {
          const rr = or.get(Vr & -Vr);
          if (void 0 !== rr && mr < rr.length && 0 !== (rr[mr] & xr)) return !0
        }
        return !1
      }
      addTag(rr, Wr) {
        if (Wr === Um) return;
        let or = rr.tagViews;
        void 0 === or && (or = rr.tagViews = new Map);
        const mr = this._slot,
          xr = this._bit;
        for (let Vr = Wr; Vr > 0; Vr &= Vr - 1) {
          const rr = Vr & -Vr;
          let Wr = or.get(rr);
          for (void 0 === Wr && (Wr = [], or.set(rr, Wr)); Wr.length <= mr;) Wr.push(0);
          Wr[mr] |= xr
        }
      }
      removeTag(rr, Wr) {
        if (Wr === Um) return;
        const or = rr.tagViews;
        if (void 0 === or) return;
        const mr = this._slot,
          xr = ~this._bit;
        for (let Vr = Wr; Vr > 0; Vr &= Vr - 1) {
          const rr = or.get(Vr & -Vr);
          void 0 !== rr && mr < rr.length && (rr[mr] &= xr)
        }
      }
      removeAllTagsOnTree(rr) {
        const Wr = rr.tagViews;
        if (void 0 === Wr) return;
        const or = this._slot,
          mr = ~this._bit;
        Wr.forEach((rr => {
          or < rr.length && (rr[or] &= mr)
        }))
      }
      add(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Um,
          or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(rr, Wr, or, !1)
      }
      _addImmediate(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Um;
        this._add(rr, Wr, !0, !0)
      }
      _add(rr, Wr, or, mr) {
        const Vr = rr?.[Nr];
        if (!Vr) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${tm(rr)}`), !1;
        const Zr = Vr.parent;
        if (!Zr && 0 !== rr[dr]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Vr.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Vr.root && this._bindRoot(Vr.root);
        const Rr = Zr?.[Nr];
        if (!mr && Rr?.isStreamCollection) return kW(Zr, this.id, Vr.parentIndex), !0;
        const gr = rr.constructor[Symbol.metadata],
          Xr = this.isVisible(Vr);
        if (!this.iterable || !or || Xr && -1 !== this.items.indexOf(rr) || this.items.push(rr), this.markVisible(Vr), or && Zr && this.addParentOf(Vr, Wr), !mr && Vr.isStreamCollection) return !0;
        if (Wr === Um && Vr.isNew) return this._markSubtreeVisible(Vr, Wr), !1;
        let nr = this.changes.get(rr[dr]);
        void 0 === nr && (nr = new Map, this.changes.set(rr[dr], nr));
        let Sr = !1;
        const Er = Vr.encDescriptor.tags;
        if (Vr.forEachChild(((rr, or) => {
            const mr = Er[or];
            if (void 0 !== mr) {
              if (!(mr === Um || Wr !== Um && 0 !== (mr & Wr))) return
            }
            this.add(rr.ref, Wr, !1) && (Sr = !0)
          })), Wr !== Um) {
          this.addTag(Vr, Wr);
          const rr = gr?.[wr];
          if (void 0 !== rr)
            for (let or = Wr; or > 0; or &= or - 1) rr[or & -or]?.forEach((rr => {
              Vr.getChange(rr) !== xr.DELETE && nr.set(rr, xr.ADD)
            }))
        }
        if ((Wr === Um || !Xr) && (!Vr.isNew || Sr))
          if (Vr.isArray && "string" !== typeof Vr.refTarget[Ur]) Vr.refTarget.items.length > 0 && (nr.set(-1, xr.ADD), Sr = !0);
          else {
            const rr = Vr.encDescriptor.tags;
            Vr.forEachLive((or => {
              const mr = rr[or];
              (void 0 === mr || mr === Um || Wr !== Um && 0 !== (mr & Wr)) && (nr.set(or, xr.ADD), Sr = !0)
            }))
          } return Sr
      }
      _markSubtreeVisible(rr, Wr) {
        const or = rr.encDescriptor.tags;
        rr.forEachChild(((rr, mr) => {
          const xr = or[mr];
          if (void 0 !== xr) {
            if (!(xr === Um || Wr !== Um && 0 !== (xr & Wr))) return
          }
          rr.isNew ? (this.markVisible(rr), this._markSubtreeVisible(rr, Wr)) : this._add(rr.ref, Wr, !1, !1)
        }))
      }
      addParentOf(rr, Wr) {
        const or = rr.parent[Nr],
          mr = rr.parentIndex;
        this.isVisible(or) || this.markVisible(or);
        const Vr = or.parent?.[Nr];
        if (Vr && this.addParentOf(or, Wr), or.hasFilteredFields && or.getChange(mr) !== xr.DELETE) {
          let Vr = this.changes.get(or.ref[dr]);
          void 0 === Vr && (Vr = new Map, this.changes.set(or.ref[dr], Vr));
          const Zr = or.encDescriptor.tags[mr];
          void 0 !== Zr && Zr !== Um && 0 !== (Zr & Wr) && this.addTag(or, Wr), Vr.set(or.isArray ? rr : mr, xr.ADD)
        }
      }
      _touchAncestorsOf(rr) {
        let Wr = rr.parent?.[Nr];
        if (void 0 === Wr) return;
        const or = [];
        for (; void 0 !== Wr;) {
          if (Wr.hasFilteredFields) {
            const rr = Wr.ref[dr];
            if (this.changes.has(rr)) break;
            or.push(Wr)
          }
          Wr = Wr.parent?.[Nr]
        }
        for (let mr = or.length - 1; mr >= 0; mr--) this.changes.set(or[mr].ref[dr], new Map)
      }
      remove(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Um,
          or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const mr = rr?.[Nr];
        if (!mr) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${tm(rr)}`), this;
        const Vr = mr.parent?.[Nr];
        if (Vr?.isStreamCollection) return this.unmarkVisible(mr), this.iterable && !or && cm(this.items, this.items.indexOf(rr)),
          function(rr, Wr, or, mr, Vr) {
            const Zr = rr._stream;
            if (void 0 === Zr) return !1;
            const dr = Zr.pendingByView.get(Wr);
            if (dr?.has(mr)) return dr.delete(mr), !1;
            const Rr = Zr.sentByView.get(Wr);
            if (Rr?.has(mr)) {
              Rr.delete(mr);
              let rr = Vr.get(or);
              return void 0 === rr && (rr = new Map, Vr.set(or, rr)), rr.set(mr, xr.DELETE), !0
            }
          }(mr.parent, this.id, mr.parent[dr], mr.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(mr), this;
        if (mr.isStreamCollection) {
          this.unmarkVisible(mr), this.iterable && !or && cm(this.items, this.items.indexOf(rr));
          const Wr = mr.ref,
            Vr = Wr._stream;
          if (void 0 !== Vr) {
            Vr.pendingByView.get(this.id)?.clear();
            const rr = Vr.sentByView.get(this.id);
            if (void 0 !== rr && rr.size > 0) {
              const or = Wr[dr];
              let mr = this.changes.get(or);
              void 0 === mr && (mr = new Map, this.changes.set(or, mr));
              for (const Wr of rr) mr.set(Wr, xr.DELETE);
              rr.clear()
            }
          }
          return this
        }
        this.unmarkVisible(mr), this.iterable && !or && cm(this.items, this.items.indexOf(rr));
        const Zr = mr.ref,
          Rr = Zr.constructor[Symbol.metadata],
          gr = Zr[dr];
        this._touchAncestorsOf(mr);
        let Xr = this.changes.get(gr);
        if (void 0 === Xr && (Xr = new Map, this.changes.set(gr, Xr)), Wr === Um) {
          const rr = mr.parent;
          if (rr && !YW.isValidInstance(rr) && mr.isFiltered) {
            const Wr = Vr.isArray ? mr : mr.parentIndex,
              or = rr[dr];
            let Zr = this.changes.get(or);
            void 0 === Zr ? (Zr = new Map, this.changes.set(or, Zr)) : Zr.get(Wr) === xr.ADD && this._dropPendingEntries(mr), Zr.set(Wr, xr.DELETE), this._recursiveDeleteVisibleChangeTree(mr)
          } else Rr?.[fr]?.forEach((rr => this._removeViewField(mr, Xr, rr)))
        } else {
          const rr = Rr?.[wr];
          if (void 0 !== rr)
            for (let or = Wr; or > 0; or &= or - 1) rr[or & -or]?.forEach((rr => this._removeViewField(mr, Xr, rr)))
        }
        return void 0 === Wr ? this.removeAllTagsOnTree(mr) : this.removeTag(mr, Wr), this
      }
      has(rr) {
        return this.isVisible(rr[Nr])
      }
      hasTag(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Um;
        return this.hasTagOnTree(rr[Nr], Wr)
      }
      subscribe(rr, Wr) {
        const or = rr?.[Nr];
        if (!or) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${tm(rr)}`), this;
        if (void 0 === this._root && void 0 !== or.root && this._bindRoot(or.root), void 0 !== Wr)
          if (or.isStreamCollection) {
            const or = CW(rr);
            null === Wr ? or.priorityByView?.delete(this.id) : (or.priorityByView ??= new Map).set(this.id, Wr)
          } else {
            const Wr = rr?.constructor?.name ?? "collection",
              mr = or.parent;
            if (void 0 === mr) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Wr} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const rr = mr?.constructor?.[Symbol.metadata]?.[or.parentIndex]?.name,
                xr = rr ? `${mr.constructor.name}#${rr}` : Wr;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${xr} is a ${Wr}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(or)) return this;
        const mr = void 0 !== or.parent && !this.isVisible(or);
        if (mr ? (this.addParentOf(or, Um), this._add(rr, Um, !1, !1)) : this.markVisible(or), this._setSubscribed(or), or.isStreamCollection) {
          const Wr = rr;
          or.forEachChild(((rr, or) => {
            kW(Wr, this.id, or)
          }))
        } else mr || or.forEachChild((rr => {
          this.markVisible(rr)
        }));
        return this
      }
      unsubscribe(rr) {
        const Wr = rr?.[Nr];
        if (!Wr) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${tm(rr)}`), this;
        if (!this.isSubscribed(Wr)) return this;
        this._clearSubscribed(Wr);
        const or = Wr.ref[dr];
        if (Wr.isStreamCollection) {
          const Wr = rr._stream;
          if (void 0 !== Wr) {
            Wr.pendingByView.get(this.id)?.clear();
            const rr = Wr.sentByView.get(this.id);
            if (void 0 !== rr && rr.size > 0) {
              let Wr = this.changes.get(or);
              void 0 === Wr && (Wr = new Map, this.changes.set(or, Wr));
              for (const or of rr) Wr.set(or, xr.DELETE);
              rr.clear()
            }
          }
        } else {
          const rr = Wr.isArray;
          let mr = this.changes.get(or);
          Wr.forEachChild(((Wr, Vr) => {
            void 0 === mr && (mr = new Map, this.changes.set(or, mr)), mr.set(rr ? Wr : Vr, xr.DELETE), this.unmarkVisible(Wr)
          }))
        }
        return this.unmarkVisible(Wr), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let rr = 0, Wr = this.items.length; rr < Wr; rr++) this.remove(this.items[rr], Um, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(rr) {
        let Wr = this.isVisible(rr);
        if (!Wr && rr.isVisibilitySharedWithParent)
          if (this.isVisible(rr.parent[Nr])) this.markVisible(rr), Wr = !0;
          else
            for (let or = rr.extraParents; void 0 !== or; or = or.next) {
              const mr = or.ref[Nr];
              if (mr.isFiltered && this.isVisible(mr)) {
                this.markVisible(rr), Wr = !0;
                break
              }
            }
        return Wr
      }
      _recursiveDeleteVisibleChangeTree(rr) {
        rr.forEachChild((rr => {
          this.unmarkVisible(rr), this._recursiveDeleteVisibleChangeTree(rr)
        }))
      }
      _dropPendingEntries(rr) {
        this.changes.delete(rr.ref[dr]), rr.forEachChild((rr => this._dropPendingEntries(rr)))
      }
      _removeViewField(rr, Wr, or) {
        const mr = Wr.get(or) === xr.ADD;
        Wr.set(or, xr.DELETE);
        const Vr = rr.ref[rr.encDescriptor.names[or]],
          Zr = Vr?.[Nr];
        Zr && (this.unmarkVisible(Zr), this._recursiveDeleteVisibleChangeTree(Zr), mr && this._dropPendingEntries(Zr))
      }
    }

    function Im(rr) {
      rr.structSwitchEmitted || (rr.shouldEmitSwitch && (rr.buffer[rr.it.offset++] = 255, WW.number(rr.buffer, rr.ref[dr], rr.it)), rr.structSwitchEmitted = !0)
    }

    function Mm(rr, Wr) {
      Hm(rr, Wr, xr.ADD)
    }

    function Jm(rr, Wr) {
      if (Wr._fullSyncGen === rr.gen) return;
      Wr._fullSyncGen = rr.gen;
      if (!rr.hasView || rr.view.isChangeTreeVisible(Wr)) {
        const or = Wr.encDescriptor;
        rr.changeTree = Wr, rr.ref = Wr.ref, rr.encoder = or.encoder, rr.filter = or.filter, rr.metadata = or.metadata, rr.treeIsFiltered = Wr.isFiltered, rr.isSchema = or.isSchema, rr.filterBitmask = or.filterBitmask, rr.tags = or.tags, rr.structSwitchEmitted = !1, rr.shouldEmitSwitch = rr.hasView || rr.it.offset > rr.initialOffset || Wr !== rr.rootChangeTree, Wr.isArray && Wr.collDirty.size > 0 && (Wr.flags |= 512), xo(Wr, rr, Mm)
      }
      Do(Wr, rr, qm)
    }

    function qm(rr, Wr, or) {
      Jm(rr, Wr)
    }

    function Hm(rr, Wr, or) {
      if (Wr < 0) {
        if (rr.treeIsFiltered !== rr.emitFiltered) return;
        return Im(rr), void(rr.buffer[rr.it.offset++] = 255 & Math.abs(Wr))
      }
      if ((rr.isSchema ? rr.treeIsFiltered || (Wr < 32 ? 0 !== (rr.filterBitmask & 1 << Wr) : void 0 !== rr.tags[Wr]) : rr.treeIsFiltered) !== rr.emitFiltered) return;
      const mr = rr.isEncodeAll ? xr.ADD : or;
      void 0 !== mr && (void 0 === rr.filter || rr.filter(rr.ref, Wr, rr.view)) && (Im(rr), rr.encoder(rr.self, rr.buffer, rr.changeTree, Wr, mr, rr.it, rr.isEncodeAll, rr.hasView, rr.metadata))
    }

    function um(rr, Wr) {
      const or = new Uint8Array(rr.length + Wr.length);
      return or.set(rr, 0), or.set(Wr, rr.length), or
    }
    class Tm {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Tm.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(rr, Wr) {
        this.context = vW.cache(rr.constructor), this.root = Wr ?? new hm(this.context), this.setState(rr)
      }
      setState(rr) {
        this.state = rr, this.state[Nr].setRoot(this.root)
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
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Wr = arguments.length > 1 ? arguments[1] : void 0,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.offset;
        return this._encodeChannel(rr, Wr, or, mr, !1)
      }
      encodeUnreliable() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Wr = arguments.length > 1 ? arguments[1] : void 0,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rr.offset;
        return this._encodeChannel(rr, Wr, or, mr, !0)
      }
      _encodeChannel(rr, Wr, or, mr, xr) {
        this.root.pendingFilterRefresh.length > 0 && Zo(this.root);
        const Vr = void 0 !== Wr,
          Zr = this.state[Nr],
          dr = this._encodeCtx;
        dr.self = this, dr.buffer = or, dr.it = rr, dr.view = Wr, dr.isEncodeAll = !1, dr.hasView = Vr, dr.emitFiltered = Vr;
        let Rr = xr ? this.root.unreliableChanges : this.root.changes;
        for (; Rr = Rr.next;) {
          const or = Rr.changeTree;
          if (Vr && !Wr.isChangeTreeVisible(or)) continue;
          const gr = xr ? or.unreliableRecorder : or;
          if (!gr || !gr.has()) continue;
          const Xr = or.encDescriptor;
          dr.changeTree = or, dr.ref = or.ref, dr.encoder = Xr.encoder, dr.filter = Xr.filter, dr.metadata = Xr.metadata, dr.treeIsFiltered = or.isFiltered, dr.isSchema = Xr.isSchema, dr.filterBitmask = Xr.filterBitmask, dr.tags = Xr.tags, dr.structSwitchEmitted = !1, dr.isRootTree = or === Zr, dr.shouldEmitSwitch = Vr || rr.offset > mr || !dr.isRootTree, gr.forEachWithCtx(dr, Hm)
        }
        return xr || Vr || !this._isStreamBroadcastMode || this._emitStreamBroadcast(or, rr), rr.offset > or.byteLength ? (or = this._resizeBuffer(or, rr.offset), rr.offset = mr, this._encodeChannel(rr, Wr, or, mr, xr)) : or.subarray(0, rr.offset)
      }
      encodeFullSync(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rr.offset;
        this.root.pendingFilterRefresh.length > 0 && Zo(this.root);
        const Vr = void 0 !== mr,
          Zr = this.state[Nr],
          dr = this._encodeCtx;
        return dr.self = this, dr.buffer = Wr, dr.it = rr, dr.view = mr, dr.isEncodeAll = !0, dr.hasView = Vr, dr.emitFiltered = or, dr.gen = ++this._fullSyncGen, dr.initialOffset = xr, dr.rootChangeTree = Zr, Jm(dr, Zr), rr.offset > Wr.byteLength ? (Wr = this._resizeBuffer(Wr, rr.offset), rr.offset = xr, this.encodeFullSync(rr, Wr, or, mr, xr)) : Wr.subarray(0, rr.offset)
      }
      _resizeBuffer(rr, Wr) {
        const or = Math.ceil(Wr / Tm.BUFFER_SIZE) * Tm.BUFFER_SIZE,
          mr = new Uint8Array(or);
        return mr.set(rr), rr === this.sharedBuffer && (this.sharedBuffer = mr), mr
      }
      encodeAll() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(rr, Wr, !1)
      }
      encodeAllView(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const xr = or.offset;
        return mr = this.encodeFullSync(or, mr, !0, rr, xr), um(mr.subarray(0, Wr), mr.subarray(xr, or.offset))
      }
      ensureCapacity(rr, Wr) {
        if (Wr + Tm.BUFFER_SIZE <= rr.byteLength) return rr;
        const or = Math.ceil((Wr + Tm.BUFFER_SIZE) / Tm.BUFFER_SIZE) * Tm.BUFFER_SIZE,
          mr = new Uint8Array(or);
        return mr.set(rr.subarray(0, Wr)), rr === this.sharedBuffer && (this.sharedBuffer = mr), mr
      }
      encodeView(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Vr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const Zr = or.offset;
        this._emitStreamPriority(rr);
        for (const Rr of rr.changes.keys()) {
          const Wr = rr.changes.get(Rr),
            Vr = this.root.changeTrees[Rr];
          if (void 0 === Vr) {
            rr.changes.delete(Rr);
            continue
          }
          if (0 === Wr.size) continue;
          const Zr = Vr.encDescriptor,
            gr = Zr.encoder,
            Xr = Zr.metadata,
            nr = Vr.ref,
            Er = Vr.refTarget;
          mr = this.ensureCapacity(mr, or.offset), mr[or.offset++] = 255, WW.number(mr, nr[dr], or);
          for (const [Rr, Br] of Wr) {
            let Wr;
            if (-1 === Rr) {
              const rr = Er.tmpItems,
                Wr = Er.deletedIndexes;
              for (let Zr = 0; Zr < rr.length; Zr++) void 0 !== rr[Zr] && !0 !== Wr[Zr] && gr(this, mr, Vr, Zr, xr.ADD, or, !1, !0, Xr);
              continue
            }
            if ("number" === typeof Rr) Wr = Rr;
            else {
              const or = Rr.indexInParent(nr);
              if (void 0 === or) continue;
              if (Wr = or, Br === xr.ADD && Vr.getChange(Wr) === xr.DELETE) {
                rr.changes.delete(Rr.ref[dr]);
                continue
              }
            }
            gr(this, mr, Vr, Wr, void 0 !== Er[Sr](Wr) && Br || xr.DELETE, or, !1, !0, Xr)
          }
        }
        return rr.changes.clear(), mr = this.encode(or, rr, mr), Vr ? um(mr.subarray(0, Wr), mr.subarray(Zr, or.offset)) : mr.subarray(Zr, or.offset)
      }
      encodeUnreliableView(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const xr = or.offset;
        return mr = this.encodeUnreliable(or, rr, mr, xr), um(mr.subarray(0, Wr), mr.subarray(xr, or.offset))
      }
      _emitStreamBroadcast(rr, Wr) {
        const or = this.root.streamTrees;
        for (const mr of or) {
          const or = mr,
            Vr = or[Nr],
            Zr = or[dr];
          if (void 0 === Zr) continue;
          const Rr = or._stream,
            gr = Rr.broadcastDeletes,
            Xr = Rr.broadcastPending,
            nr = Rr.sentBroadcast,
            Er = gr.size > 0,
            Br = Xr.size > 0,
            Ur = Vr.encDescriptor,
            zr = Ur.encoder,
            Dr = Ur.metadata;
          if (Er || Br) {
            if (rr[Wr.offset++] = 255, WW.number(rr, Zr, Wr), Er) {
              for (const or of gr) zr(this, rr, Vr, or, xr.DELETE, Wr, !1, !1, Dr);
              gr.clear()
            }
            const mr = Rr.maxPerTick,
              Br = [];
            let Ur = 0;
            const pr = [];
            for (const Zr of Xr) {
              if (Ur >= mr) break;
              const dr = or[Sr](Zr);
              void 0 !== dr ? (zr(this, rr, Vr, Zr, xr.ADD, Wr, !1, !1, Dr), nr.add(Zr), Br.push(dr), pr.push(Zr), Ur++) : pr.push(Zr)
            }
            for (const rr of pr) Xr.delete(rr);
            for (const or of Br) {
              const mr = or[Nr];
              if (void 0 === mr) continue;
              const Vr = or[dr];
              if (void 0 === Vr) continue;
              rr[Wr.offset++] = 255, WW.number(rr, Vr, Wr);
              const Zr = mr.encDescriptor,
                Rr = Zr.encoder,
                gr = Zr.metadata;
              mr.forEachLive((or => {
                YW.hasUnreliableAtIndex(gr, or) || Rr(this, rr, mr, or, xr.ADD, Wr, !1, !1, gr)
              }))
            }
          }
          for (const mr of nr) {
            const xr = or[Sr](mr);
            if (void 0 === xr) continue;
            const Vr = xr[Nr];
            if (void 0 === Vr || !Vr.has()) continue;
            const Zr = xr[dr];
            if (void 0 === Zr) continue;
            rr[Wr.offset++] = 255, WW.number(rr, Zr, Wr);
            const Rr = Vr.encDescriptor,
              gr = Rr.encoder,
              Xr = Rr.metadata;
            Vr.forEach(((or, mr) => {
              or < 0 || YW.hasUnreliableAtIndex(Xr, or) || gr(this, rr, Vr, or, mr, Wr, !1, !1, Xr)
            }))
          }
        }
      }
      _emitStreamPriority(rr) {
        const Wr = this.root.streamTrees;
        if (0 === Wr.size) return;
        const or = rr.id;
        for (const mr of Wr) {
          const Wr = mr,
            Vr = Wr._stream,
            Zr = Vr.pendingByView.get(or);
          if (void 0 === Zr || 0 === Zr.size) continue;
          const Rr = Vr.priorityByView?.get(or),
            gr = void 0 !== Rr,
            Xr = Vr.priority,
            nr = Vr.maxPerTick,
            Er = [],
            Br = [];
          if (gr || void 0 !== Xr) {
            const or = [],
              mr = [];
            let xr = 0;
            for (const Vr of Zr) {
              const Zr = Wr[Sr](Vr);
              if (void 0 === Zr) {
                Br.push(Vr);
                continue
              }
              const dr = gr ? Rr(Zr) : Xr(rr, Zr);
              if (xr < nr) {
                let rr = xr++;
                for (; rr > 0 && mr[rr - 1] < dr;) mr[rr] = mr[rr - 1], or[rr] = or[rr - 1], rr--;
                mr[rr] = dr, or[rr] = Vr
              } else if (dr > mr[nr - 1]) {
                let rr = nr - 1;
                for (; rr > 0 && mr[rr - 1] < dr;) mr[rr] = mr[rr - 1], or[rr] = or[rr - 1], rr--;
                mr[rr] = dr, or[rr] = Vr
              }
            }
            for (let rr = 0; rr < xr; rr++) Er.push(or[rr])
          } else
            for (const rr of Zr) {
              if (Er.length >= nr) break;
              Er.push(rr)
            }
          for (const rr of Br) Zr.delete(rr);
          const Ur = Er.length;
          let zr = Vr.sentByView.get(or);
          void 0 === zr && (zr = new Set, Vr.sentByView.set(or, zr));
          for (let or = 0; or < Ur; or++) {
            const mr = Er[or],
              Vr = Wr[Sr](mr);
            if (void 0 === Vr) {
              Zr.delete(mr);
              continue
            }
            rr._addImmediate(Vr);
            const Rr = Vr[Nr];
            if (void 0 !== Rr) {
              const Wr = Vr[dr];
              let or = rr.changes.get(Wr);
              void 0 === or && (or = new Map, rr.changes.set(Wr, or));
              const mr = Rr.metadata;
              Rr.forEachLive((rr => {
                YW.hasUnreliableAtIndex(mr, rr) || or.set(rr, xr.ADD)
              }))
            }
            Zr.delete(mr), zr.add(mr)
          }
        }
      }
      discardChanges() {
        const rr = this.root.changes;
        let Wr = rr.next;
        const or = this.root;
        for (; Wr;) {
          const rr = Wr.next;
          Wr.changeTree.endEncode(), or.releaseNode(Wr), Wr = rr
        }
        rr.next = void 0, rr.tail = void 0
      }
      discardUnreliableChanges() {
        const rr = this.root.unreliableChanges;
        let Wr = rr.next;
        const or = this.root;
        for (; Wr;) {
          const rr = Wr.next;
          Wr.changeTree.endEncodeUnreliable(), or.releaseNode(Wr), Wr = rr
        }
        rr.next = void 0, rr.tail = void 0
      }
      tryEncodeTypeId(rr, Wr, or, mr) {
        const xr = this.context.getTypeId(Wr),
          Vr = this.context.getTypeId(or);
        void 0 !== Vr ? xr !== Vr && (rr[mr.offset++] = 213, WW.number(rr, Vr, mr)) : console.warn(`@colyseus/schema WARNING: Class "${or.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const rr = this.root;
        if (0 === rr.streamTrees.size) return !1;
        const Wr = 0 === rr.activeViews.size;
        for (const or of rr.streamTrees)
          if (Wr ? OW(or) : wW(or, rr)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Ym extends Error {
      constructor(rr) {
        super(rr), this.name = "DecodingWarning"
      }
    }
    const sm = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class ym {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(rr, Wr) {
        let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(rr, Wr), void 0 === Wr[dr] ? (sm.value = rr, Object.defineProperty(Wr, dr, sm)) : Wr[dr] !== rr && (Wr[dr] = rr), or && (this.refCount[rr] = (this.refCount[rr] || 0) + 1), this.deletedRefs.has(rr) && this.deletedRefs.delete(rr)
      }
      removeRef(rr) {
        const Wr = this.refCount[rr];
        if (void 0 !== Wr)
          if (0 !== Wr)(this.refCount[rr] = Wr - 1) <= 0 && this.deletedRefs.add(rr);
          else try {
            const Wr = this.refs.get(rr);
            throw new Ym(`trying to remove refId '${rr}' with 0 refCount (${Wr.constructor.name}: ${JSON.stringify(Wr)})`)
          } catch (Rx) {
            console.warn(Rx)
          } else try {
            throw new Ym("trying to remove refId that doesn't exist: " + rr)
          } catch (Rx) {
            console.warn(Rx)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((rr => {
          if (this.refCount[rr] > 0) return;
          const Wr = this.refs.get(rr),
            or = Wr.constructor[Symbol.metadata];
          if (null != or)
            for (const mr in or) {
              const rr = Wr[or[mr].name];
              if ("object" === typeof rr && rr) {
                const Wr = rr[dr];
                void 0 === Wr || this.deletedRefs.has(Wr) || this.removeRef(Wr)
              }
            } else "function" === typeof Wr[Ur] && Array.from(Wr.values()).forEach((rr => {
              const Wr = rr[dr];
              void 0 === Wr || this.deletedRefs.has(Wr) || this.removeRef(Wr)
            }));
          this.refs.delete(rr), delete this.refCount[rr], delete this.callbacks[rr]
        })), this.deletedRefs.clear()
      }
      addCallback(rr, Wr, or) {
        if (void 0 === rr) {
          const rr = "number" === typeof Wr ? xr[Wr] : Wr;
          throw new Error(`Can't addCallback on '${rr}' (refId is undefined)`)
        }
        return this.callbacks[rr] || (this.callbacks[rr] = {}), this.callbacks[rr][Wr] || (this.callbacks[rr][Wr] = []), this.callbacks[rr][Wr].push(or), () => this.removeCallback(rr, Wr, or)
      }
      removeCallback(rr, Wr, or) {
        const mr = this.callbacks?.[rr]?.[Wr]?.indexOf(or);
        void 0 !== mr && -1 !== mr && cm(this.callbacks[rr][Wr], mr)
      }
    }
    class im {
      context;
      state;
      root;
      currentRefId = 0;
      bJ;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(rr, Wr) {
        this.setState(rr), this.context = Wr || new vW(rr.constructor)
      }
      setState(rr) {
        this.state = rr, this.root = new ym, this.root.addRef(0, rr)
      }
      decode(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const xr = void 0 !== this.bJ ? [] : null,
          Vr = this.root,
          Zr = rr.byteLength;
        let dr = or.constructor[Xr];
        for (this.currentRefId = 0; Wr.offset < Zr;) {
          if (rr[Wr.offset] == mr) {
            Wr.offset++, or[Kr]?.();
            const mr = pW.number(rr, Wr),
              xr = Vr.refs.get(mr);
            xr ? (or = xr, dr = or.constructor[Xr], this.currentRefId = mr) : (console.error(`"refId" not found: ${mr}`, {
              previousRef: or,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(rr, Wr, Zr));
            continue
          } - 1 !== dr(this, rr, Wr, or, xr) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(rr, Wr, Zr))
        }
        return or[Kr]?.(), null !== this.resyncVisited && function(rr, Wr) {
          rr.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : Jo(rr, rr.state, new Set, Wr)
        }(this, xr), null !== xr && this.bJ?.(xr), Vr.garbageCollectDeletedRefs(), xr
      }
      decodeResync(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(rr, Wr)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(rr, Wr, or) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const xr = {
          offset: Wr.offset
        };
        for (; Wr.offset < or && (rr[Wr.offset] !== mr || (xr.offset = Wr.offset + 1, !this.root.refs.has(pW.number(rr, xr))));) Wr.offset++
      }
      getInstanceType(rr, Wr, or) {
        let mr;
        if (213 === rr[Wr.offset]) {
          Wr.offset++;
          const or = pW.number(rr, Wr);
          mr = this.context.get(or)
        }
        return mr || or
      }
      createInstanceOfType(rr) {
        return rr.initializeForDecoder()
      }
      removeChildRefs(rr, Wr) {
        const or = "string" !== typeof rr[Ur],
          mr = rr[dr];
        rr.forEach(((Vr, Zr) => {
          Wr?.push({
            ref: rr,
            refId: mr,
            op: xr.DELETE,
            field: Zr,
            value: void 0,
            previousValue: Vr
          }), or && this.root.removeRef(Vr[dr])
        }))
      }
    }
    const Pm = fm({
        min: Nm.float64(),
        max: Nm.float64(),
        bits: Nm.uint8(),
        mode: Nm.uint8()
      }, "QuantizedDescriptor"),
      jm = fm({
        name: Nm.string(),
        type: Nm.string(),
        referencedType: Nm.number(),
        childPrimitive: Nm.string(),
        quantized: Nm.ref(Pm).optional()
      }, "ReflectionField"),
      rx = fm({
        id: Nm.number(),
        extendsId: Nm.number(),
        fields: Nm.array(jm)
      }, "ReflectionType"),
      Wx = fm({
        types: Nm.array(rx),
        rootType: Nm.number()
      }, "Reflection");

    function ox(rr) {
      const Wr = rr.root,
        or = Wr.callbacks,
        mr = new WeakMap;
      let Vr;

      function Zr(rr, or) {
        let gr = or.instance?.constructor[Symbol.metadata] || rr,
          Xr = or.instance && "function" === typeof or.instance.forEach || rr && !Om.is(rr);
        if (gr && !Xr) {
          const rr = function(rr, xr, Zr, Rr) {
            return Rr && void 0 !== or.instance[xr] && !mr.has(Vr) && Zr(or.instance[xr], void 0), Wr.addCallback(rr[dr], xr, Zr)
          };
          return new Proxy({
            listen: function(Wr, xr) {
              let Zr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (or.instance) return rr(or.instance, Wr, xr, Zr);
              {
                let dr = () => {};
                return or.onInstanceAvailable(((or, Rr) => {
                  dr = rr(or, Wr, xr, Zr && Rr && !mr.has(Vr))
                })), () => dr()
              }
            },
            onChange: function(rr) {
              return Wr.addCallback(or.instance[dr], xr.REPLACE, rr)
            },
            bindTo: function(rr, mr) {
              return mr || (mr = Object.keys(gr).map((rr => gr[rr].name))), Wr.addCallback(or.instance[dr], xr.REPLACE, (() => {
                mr.forEach((Wr => rr[Wr] = or.instance[Wr]))
              }))
            }
          }, {
            get(rr, Wr) {
              const mr = gr[gr[Wr]];
              if (mr) {
                const rr = or.instance?.[Wr],
                  xr = mr => {
                    const xr = Rr(or.instance).listen(Wr, ((rr, Wr) => {
                      mr(rr, !1), xr?.()
                    }), !1);
                    void 0 !== rr?.[dr] && mr(rr, !0)
                  };
                return Zr(mr.type, {
                  instance: void 0 !== rr?.[dr] && rr,
                  parentInstance: or.instance,
                  onInstanceAvailable: xr
                })
              }
              return rr[Wr]
            },
            has: (rr, Wr) => void 0 !== gr[Wr],
            set(rr, Wr, or) {
              throw new Error("not allowed")
            },
            deleteProperty(rr, Wr) {
              throw new Error("not allowed")
            }
          })
        } {
          const rr = function(rr, or, Zr) {
              return Zr && rr.forEach(((rr, Wr) => or(rr, Wr))), Wr.addCallback(rr[dr], xr.ADD, ((rr, Wr) => {
                mr.set(or, !0), Vr = or, or(rr, Wr), mr.delete(or), Vr = void 0
              }))
            },
            Zr = function(rr, or) {
              return Wr.addCallback(rr[dr], xr.DELETE, or)
            },
            Rr = function(rr, or) {
              return Wr.addCallback(rr[dr], xr.REPLACE, or)
            };
          return new Proxy({
            mw: function(Wr) {
              let xr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (or.instance) return rr(or.instance, Wr, xr && !mr.has(Vr));
              if (or.onInstanceAvailable) {
                let Zr = () => {};
                return or.onInstanceAvailable(((or, dr) => {
                  Zr = rr(or, Wr, xr && dr && !mr.has(Vr))
                })), () => Zr()
              }
            },
            XM: function(rr) {
              if (or.instance) return Zr(or.instance, rr);
              if (or.onInstanceAvailable) {
                let Wr = () => {};
                return or.onInstanceAvailable((or => {
                  Wr = Zr(or, rr)
                })), () => Wr()
              }
            },
            onChange: function(rr) {
              if (or.instance) return Rr(or.instance, rr);
              if (or.onInstanceAvailable) {
                let Wr = () => {};
                return or.onInstanceAvailable((or => {
                  Wr = Rr(or, rr)
                })), () => Wr()
              }
            }
          }, {
            get(rr, Wr) {
              if (!rr[Wr]) throw new Error(`Can't access '${Wr}' through callback proxy. access the instance directly.`);
              return rr[Wr]
            },
            has: (rr, Wr) => void 0 !== rr[Wr],
            set(rr, Wr, or) {
              throw new Error("not allowed")
            },
            deleteProperty(rr, Wr) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function Rr(rr) {
        return Zr(void 0, {
          instance: rr
        })
      }
      return rr.bJ = function(rr) {
        const Wr = new Set;
        for (let mr = 0, Vr = rr.length; mr < Vr; mr++) {
          const Vr = rr[mr],
            Zr = Vr.refId,
            Rr = Vr.ref,
            gr = or[Zr];
          if (gr) {
            if ((Vr.op & xr.DELETE) === xr.DELETE && Om.isSchema(Vr.previousValue)) {
              const rr = or[Vr.previousValue[dr]]?.[xr.DELETE];
              for (let Wr = rr?.length - 1; Wr >= 0; Wr--) rr[Wr]()
            }
            if (Om.isSchema(Rr)) {
              if (!Wr.has(Zr)) {
                const rr = gr?.[xr.REPLACE];
                for (let Wr = rr?.length - 1; Wr >= 0; Wr--) rr[Wr]()
              }
              if (gr.hasOwnProperty(Vr.field)) {
                const rr = gr[Vr.field];
                for (let Wr = rr?.length - 1; Wr >= 0; Wr--) rr[Wr](Vr.value, Vr.previousValue)
              }
            } else {
              if ((Vr.op & xr.DELETE) === xr.DELETE) {
                if (void 0 !== Vr.previousValue) {
                  const rr = gr[xr.DELETE];
                  for (let Wr = rr?.length - 1; Wr >= 0; Wr--) rr[Wr](Vr.previousValue, Vr.dynamicIndex ?? Vr.field)
                }
                if ((Vr.op & xr.ADD) === xr.ADD) {
                  const rr = gr[xr.ADD];
                  for (let Wr = rr?.length - 1; Wr >= 0; Wr--) rr[Wr](Vr.value, Vr.dynamicIndex ?? Vr.field)
                }
              } else if ((Vr.op & xr.ADD) === xr.ADD && Vr.previousValue !== Vr.value) {
                const rr = gr[xr.ADD];
                for (let Wr = rr?.length - 1; Wr >= 0; Wr--) rr[Wr](Vr.value, Vr.dynamicIndex ?? Vr.field)
              }
              if (Vr.value !== Vr.previousValue && (void 0 !== Vr.value || void 0 !== Vr.previousValue)) {
                const rr = gr[xr.REPLACE];
                for (let Wr = rr?.length - 1; Wr >= 0; Wr--) rr[Wr](Vr.value, Vr.dynamicIndex ?? Vr.field)
              }
            }
            Wr.add(Zr)
          }
        }
      }, Rr
    }

    function mx(rr, Wr) {
      rr.bJ = Wr
    }
    Wx.encode = function(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const or = rr.context,
        mr = new Wx,
        xr = new Tm(mr),
        Vr = or.schemas.get(rr.state.constructor);
      Vr > 0 && (mr.rootType = Vr);
      const Zr = new Set,
        dr = {},
        Rr = rr => {
          if (void 0 === rr.extendsId || Zr.has(rr.extendsId)) {
            Zr.add(rr.id), mr.types.push(rr);
            const Wr = dr[rr.id];
            void 0 !== Wr && (delete dr[rr.id], Wr.forEach((rr => Rr(rr))))
          } else void 0 === dr[rr.extendsId] && (dr[rr.extendsId] = []), dr[rr.extendsId].push(rr)
        };
      or.schemas.forEach(((rr, Wr) => {
        const mr = new rx;
        mr.id = Number(rr);
        const xr = Object.getPrototypeOf(Wr);
        xr !== Om && (mr.extendsId = or.schemas.get(xr));
        const Vr = Wr[Symbol.metadata];
        if (Vr !== xr[Symbol.metadata]) {
          const rr = Vr[Cr] ?? -1;
          for (let Wr = 0; Wr <= rr; Wr++) {
            const rr = Vr[Wr];
            if (void 0 === rr) continue;
            const xr = rr.name;
            if (!Object.prototype.hasOwnProperty.call(Vr, xr)) continue;
            const Zr = new jm;
            let dr;
            if (Zr.name = xr, "string" === typeof rr.type) dr = rr.type;
            else if (GW(rr.type)) {
              const Wr = rr.type.quantized;
              dr = "quantized";
              const or = new Pm;
              or.min = Wr.min, or.max = Wr.max, or.bits = Wr.bits, or.mode = Wr.wrap ? 1 : 0, Zr.quantized = or
            } else {
              let Wr;
              Om.is(rr.type) ? (dr = "ref", Wr = rr.type) : (dr = Object.keys(rr.type)[0], "string" === typeof rr.type[dr] ? Zr.childPrimitive = rr.type[dr] : Wr = rr.type[dr]), Zr.referencedType = Wr ? or.getTypeId(Wr) : -1
            }
            Zr.type = dr, mr.fields.push(Zr)
          }
        }
        Rr(mr)
      }));
      for (const gr in dr) dr[gr].forEach((rr => mr.types.push(rr)));
      return xr.encodeAll(Wr).slice(0, Wr.offset)
    }, Wx.decode = function(rr, Wr) {
      const or = new Wx;
      new im(or).decode(rr, Wr);
      const mr = new vW;
      or.types.forEach((rr => {
        const Wr = mr.get(rr.extendsId) ?? Om,
          or = class extends Wr {};
        vW.register(or), mr.add(or, rr.id)
      }), {});
      or.types.forEach((rr => {
        const Wr = mr.get(rr.id),
          xr = YW.initialize(Wr),
          Vr = [];
        let Zr = rr;
        do {
          Vr.push(Zr), Zr = or.types.find((rr => rr.id === Zr.extendsId))
        } while (Zr);
        let dr = 0;
        Vr.reverse().forEach((rr => {
          ((rr, Wr, or) => {
            Wr.fields.forEach(((Wr, xr) => {
              const Vr = or + xr;
              if (void 0 !== Wr.quantized) {
                const or = Wr.quantized;
                YW.addField(rr, Vr, Wr.name, {
                  quantized: bW({
                    min: or.min,
                    max: or.max,
                    bits: or.bits,
                    mode: 1 === or.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Wr.referencedType) {
                const or = Wr.type,
                  xr = mr.get(Wr.referencedType) ?? Wr.childPrimitive;
                "ref" === or ? YW.addField(rr, Vr, Wr.name, xr) : YW.addField(rr, Vr, Wr.name, {
                  [or]: xr
                })
              } else YW.addField(rr, Vr, Wr.name, Wr.type)
            }))
          })(xr, rr, dr), dr += rr.fields.length
        }))
      }));
      const xr = new(mr.get(or.rootType || 0));
      return new im(xr, mr)
    }, Wx.makeEncodable = function(rr) {
      const Wr = rr[Symbol.metadata];
      if (!Wr) return rr;
      const or = Wr[Cr];
      if (void 0 === or) return rr;
      for (let mr = 0; mr <= or; mr++) {
        const or = Wr[mr];
        or && YW.defineField(rr, Wr, mr, or.name, or.type)
      }
      return Object.prototype.hasOwnProperty.call(rr, Fr) && delete rr[Fr], rr
    };
    class xx {
      fn;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(rr) {
        this.fn = rr, this.fn.bJ = this.bJ.bind(this)
      }
      get callbacks() {
        return this.fn.root.callbacks
      }
      get state() {
        return this.fn.state
      }
      addCallback(rr, Wr, or) {
        return this.fn.root.addCallback(rr, Wr, or)
      }
      addCallbackOrWaitCollectionAvailable(rr, Wr, or, mr) {
        let Vr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Zr = () => {};
        const Rr = () => Zr(),
          gr = rr[Wr];
        if (gr && void 0 !== gr[dr]) return Vr = Vr && !1 === this.isTriggering, or === xr.ADD && Vr && gr.forEach(((rr, Wr) => {
          mr(rr, Wr)
        })), this.addCallback(gr[dr], or, mr);
        {
          let xr;
          return xr = this.addCallback(rr[dr], Wr, ((rr, Wr) => {
            null !== rr && void 0 !== rr && (xr(), Zr = this.addCallback(rr[dr], or, mr))
          })), Zr = xr, Rr
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(rr, Wr, or) {
        let mr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        mr = mr && !1 === this.isTriggering;
        const xr = rr[Wr];
        return mr && null !== xr && void 0 !== xr && or(xr, void 0), this.addCallback(rr[dr], Wr, or)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const rr = arguments.length <= 0 ? void 0 : arguments[0],
            Wr = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(rr[dr], xr.REPLACE, Wr)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], xr.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], xr.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      mw() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], xr.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], xr.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      XM() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], xr.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], xr.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(rr, Wr, or) {
        let mr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Vr = rr.constructor[Symbol.metadata];
        or || (or = Object.keys(Vr).filter((rr => !isNaN(Number(rr)))).map((rr => Vr[rr].name)));
        const Zr = () => {
          for (const mr of or) {
            const or = rr[mr];
            void 0 !== or && (Wr[mr] = or)
          }
        };
        return mr && Zr(), this.addCallback(rr[dr], xr.REPLACE, Zr)
      }
      bJ(rr) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Wr = 0, or = rr.length; Wr < or; Wr++) {
          const or = rr[Wr],
            mr = or.refId,
            Vr = or.ref,
            Zr = this.callbacks[mr];
          if (Zr) {
            if ((or.op & xr.DELETE) === xr.DELETE && Om.isSchema(or.previousValue)) {
              const rr = or.previousValue[dr],
                Wr = this.callbacks[rr]?.[xr.DELETE];
              if (Wr)
                for (let or = Wr.length - 1; or >= 0; or--) try {
                  Wr[or]()
                } catch (Rx) {
                  console.error(Rx)
                }
            }
            if (Om.isSchema(Vr)) {
              if (!this.uniqueRefIds.has(mr)) {
                const rr = Zr[xr.REPLACE];
                if (rr)
                  for (let Wr = rr.length - 1; Wr >= 0; Wr--) try {
                    rr[Wr]()
                  } catch (Rx) {
                    console.error(Rx)
                  }
              }
              const rr = Zr[or.field];
              if (rr)
                for (let Wr = rr.length - 1; Wr >= 0; Wr--) try {
                  rr[Wr](or.value, or.previousValue)
                } catch (Rx) {
                  console.error(Rx)
                }
            } else {
              const rr = or.dynamicIndex ?? or.field;
              if ((or.op & xr.DELETE) === xr.DELETE) {
                if (void 0 !== or.previousValue) {
                  const Wr = Zr[xr.DELETE];
                  if (Wr)
                    for (let mr = Wr.length - 1; mr >= 0; mr--) try {
                      Wr[mr](or.previousValue, rr)
                    } catch (Rx) {
                      console.error(Rx)
                    }
                }
                if ((or.op & xr.ADD) === xr.ADD) {
                  const Wr = Zr[xr.ADD];
                  if (Wr)
                    for (let mr = Wr.length - 1; mr >= 0; mr--) try {
                      Wr[mr](or.value, rr)
                    } catch (Rx) {
                      console.error(Rx)
                    }
                }
              } else if ((or.op & xr.ADD) === xr.ADD && or.previousValue !== or.value) {
                const Wr = Zr[xr.ADD];
                if (Wr)
                  for (let mr = Wr.length - 1; mr >= 0; mr--) try {
                    Wr[mr](or.value, rr)
                  } catch (Rx) {
                    console.error(Rx)
                  }
              }
              if (or.value !== or.previousValue) {
                const Wr = Zr[xr.REPLACE];
                if (Wr)
                  for (let mr = Wr.length - 1; mr >= 0; mr--) try {
                    Wr[mr](rr, or.value)
                  } catch (Rx) {
                    console.error(Rx)
                  }
              }
            }
            this.uniqueRefIds.add(mr)
          }
        }
        this.isTriggering = !1
      }
    }
    const Vx = {
      get(rr) {
        if (rr instanceof im) return new xx(rr);
        if ("fn" in rr.zD) return new xx(rr.zD.fn);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(rr) {
        if (rr instanceof im) return ox(rr);
        if ("fn" in rr.zD) return ox(rr.zD.fn);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (rr, Wr) => mx(rr, Wr)
    };
    class Zx {
      _free = [];
      _factory;
      _maxSize;
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = rr, this._maxSize = Wr.maxSize ?? 1 / 0;
        const or = Wr.preallocate ?? 0;
        for (let mr = 0; mr < or; mr++) this._free.push(rr())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(rr) {
        Om.reset(rr), this._free.length < this._maxSize && this._free.push(rr)
      }
      get size() {
        return this._free.length
      }
    }

    function dx(rr) {
      return new Zx((() => new rr), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    lW("map", {
      constructor: Zm
    }), lW("array", {
      constructor: xm
    }), lW("set", {
      constructor: Rm
    }), lW("collection", {
      constructor: dm
    })
  },
  11717: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      __addDisposableResource: () => Gr,
      __assign: () => Vr,
      __asyncDelegator: () => ar,
      __asyncGenerator: () => Fr,
      __asyncValues: () => Cr,
      __await: () => Qr,
      __awaiter: () => Br,
      __classPrivateFieldGet: () => hr,
      __classPrivateFieldIn: () => br,
      __classPrivateFieldSet: () => cr,
      __createBinding: () => Ur,
      __decorate: () => dr,
      __disposeResources: () => er,
      __esDecorate: () => gr,
      __exportStar: () => zr,
      __extends: () => xr,
      __generator: () => Nr,
      __importDefault: () => kr,
      __importStar: () => Or,
      __makeTemplateObject: () => Ar,
      __metadata: () => Er,
      __param: () => Rr,
      __propKey: () => nr,
      __read: () => pr,
      __rest: () => Zr,
      __rewriteRelativeImportExtension: () => Ir,
      __runInitializers: () => Xr,
      __setFunctionName: () => Sr,
      __spread: () => Kr,
      __spreadArray: () => lr,
      __spreadArrays: () => Lr,
      __values: () => Dr,
      default: () => vr
    });
    var mr = function(rr, Wr) {
      return mr = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(rr, Wr) {
        rr.__proto__ = Wr
      } || function(rr, Wr) {
        for (var or in Wr) Object.prototype.hasOwnProperty.call(Wr, or) && (rr[or] = Wr[or])
      }, mr(rr, Wr)
    };

    function xr(rr, Wr) {
      if ("function" !== typeof Wr && null !== Wr) throw new TypeError("Class extends value " + String(Wr) + " is not a constructor or null");

      function or() {
        this.constructor = rr
      }
      mr(rr, Wr), rr.prototype = null === Wr ? Object.create(Wr) : (or.prototype = Wr.prototype, new or)
    }
    var Vr = function() {
      return Vr = Object.assign || function(rr) {
        for (var Wr, or = 1, mr = arguments.length; or < mr; or++)
          for (var xr in Wr = arguments[or]) Object.prototype.hasOwnProperty.call(Wr, xr) && (rr[xr] = Wr[xr]);
        return rr
      }, Vr.apply(this, arguments)
    };

    function Zr(rr, Wr) {
      var or = {};
      for (var mr in rr) Object.prototype.hasOwnProperty.call(rr, mr) && Wr.indexOf(mr) < 0 && (or[mr] = rr[mr]);
      if (null != rr && "function" === typeof Object.getOwnPropertySymbols) {
        var xr = 0;
        for (mr = Object.getOwnPropertySymbols(rr); xr < mr.length; xr++) Wr.indexOf(mr[xr]) < 0 && Object.prototype.propertyIsEnumerable.call(rr, mr[xr]) && (or[mr[xr]] = rr[mr[xr]])
      }
      return or
    }

    function dr(rr, Wr, or, mr) {
      var xr, Vr = arguments.length,
        Zr = Vr < 3 ? Wr : null === mr ? mr = Object.getOwnPropertyDescriptor(Wr, or) : mr;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) Zr = Reflect.decorate(rr, Wr, or, mr);
      else
        for (var dr = rr.length - 1; dr >= 0; dr--)(xr = rr[dr]) && (Zr = (Vr < 3 ? xr(Zr) : Vr > 3 ? xr(Wr, or, Zr) : xr(Wr, or)) || Zr);
      return Vr > 3 && Zr && Object.defineProperty(Wr, or, Zr), Zr
    }

    function Rr(rr, Wr) {
      return function(or, mr) {
        Wr(or, mr, rr)
      }
    }

    function gr(rr, Wr, or, mr, xr, Vr) {
      function Zr(rr) {
        if (void 0 !== rr && "function" !== typeof rr) throw new TypeError("Function expected");
        return rr
      }
      for (var dr, Rr = mr.kind, gr = "getter" === Rr ? "get" : "setter" === Rr ? "set" : "value", Xr = !Wr && rr ? mr.static ? rr : rr.prototype : null, nr = Wr || (Xr ? Object.getOwnPropertyDescriptor(Xr, mr.name) : {}), Sr = !1, Er = or.length - 1; Er >= 0; Er--) {
        var Br = {};
        for (var Nr in mr) Br[Nr] = "access" === Nr ? {} : mr[Nr];
        for (var Nr in mr.access) Br.access[Nr] = mr.access[Nr];
        Br.addInitializer = function(rr) {
          if (Sr) throw new TypeError("Cannot add initializers after decoration has completed");
          Vr.push(Zr(rr || null))
        };
        var Ur = (0, or[Er])("accessor" === Rr ? {
          get: nr.get,
          set: nr.set
        } : nr[gr], Br);
        if ("accessor" === Rr) {
          if (void 0 === Ur) continue;
          if (null === Ur || "object" !== typeof Ur) throw new TypeError("Object expected");
          (dr = Zr(Ur.get)) && (nr.get = dr), (dr = Zr(Ur.set)) && (nr.set = dr), (dr = Zr(Ur.init)) && xr.unshift(dr)
        } else(dr = Zr(Ur)) && ("field" === Rr ? xr.unshift(dr) : nr[gr] = dr)
      }
      Xr && Object.defineProperty(Xr, mr.name, nr), Sr = !0
    }

    function Xr(rr, Wr, or) {
      for (var mr = arguments.length > 2, xr = 0; xr < Wr.length; xr++) or = mr ? Wr[xr].call(rr, or) : Wr[xr].call(rr);
      return mr ? or : void 0
    }

    function nr(rr) {
      return "symbol" === typeof rr ? rr : "".concat(rr)
    }

    function Sr(rr, Wr, or) {
      return "symbol" === typeof Wr && (Wr = Wr.description ? "[".concat(Wr.description, "]") : ""), Object.defineProperty(rr, "name", {
        configurable: !0,
        value: or ? "".concat(or, " ", Wr) : Wr
      })
    }

    function Er(rr, Wr) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(rr, Wr)
    }

    function Br(rr, Wr, or, mr) {
      return new(or || (or = Promise))((function(xr, Vr) {
        function Zr(rr) {
          try {
            Rr(mr.next(rr))
          } catch (Wr) {
            Vr(Wr)
          }
        }

        function dr(rr) {
          try {
            Rr(mr.throw(rr))
          } catch (Wr) {
            Vr(Wr)
          }
        }

        function Rr(rr) {
          var Wr;
          rr.done ? xr(rr.value) : (Wr = rr.value, Wr instanceof or ? Wr : new or((function(rr) {
            rr(Wr)
          }))).then(Zr, dr)
        }
        Rr((mr = mr.apply(rr, Wr || [])).next())
      }))
    }

    function Nr(rr, Wr) {
      var or, mr, xr, Vr = {
          label: 0,
          sent: function() {
            if (1 & xr[0]) throw xr[1];
            return xr[1]
          },
          trys: [],
          ops: []
        },
        Zr = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return Zr.next = dr(0), Zr.throw = dr(1), Zr.return = dr(2), "function" === typeof Symbol && (Zr[Symbol.iterator] = function() {
        return this
      }), Zr;

      function dr(dr) {
        return function(Rr) {
          return function(dr) {
            if (or) throw new TypeError("Generator is already executing.");
            for (; Zr && (Zr = 0, dr[0] && (Vr = 0)), Vr;) try {
              if (or = 1, mr && (xr = 2 & dr[0] ? mr.return : dr[0] ? mr.throw || ((xr = mr.return) && xr.call(mr), 0) : mr.next) && !(xr = xr.call(mr, dr[1])).done) return xr;
              switch (mr = 0, xr && (dr = [2 & dr[0], xr.value]), dr[0]) {
                case 0:
                case 1:
                  xr = dr;
                  break;
                case 4:
                  return Vr.label++, {
                    value: dr[1],
                    done: !1
                  };
                case 5:
                  Vr.label++, mr = dr[1], dr = [0];
                  continue;
                case 7:
                  dr = Vr.ops.pop(), Vr.trys.pop();
                  continue;
                default:
                  if (!(xr = (xr = Vr.trys).length > 0 && xr[xr.length - 1]) && (6 === dr[0] || 2 === dr[0])) {
                    Vr = 0;
                    continue
                  }
                  if (3 === dr[0] && (!xr || dr[1] > xr[0] && dr[1] < xr[3])) {
                    Vr.label = dr[1];
                    break
                  }
                  if (6 === dr[0] && Vr.label < xr[1]) {
                    Vr.label = xr[1], xr = dr;
                    break
                  }
                  if (xr && Vr.label < xr[2]) {
                    Vr.label = xr[2], Vr.ops.push(dr);
                    break
                  }
                  xr[2] && Vr.ops.pop(), Vr.trys.pop();
                  continue
              }
              dr = Wr.call(rr, Vr)
            } catch (Rr) {
              dr = [6, Rr], mr = 0
            } finally {
              or = xr = 0
            }
            if (5 & dr[0]) throw dr[1];
            return {
              value: dr[0] ? dr[1] : void 0,
              done: !0
            }
          }([dr, Rr])
        }
      }
    }
    var Ur = Object.create ? function(rr, Wr, or, mr) {
      void 0 === mr && (mr = or);
      var xr = Object.getOwnPropertyDescriptor(Wr, or);
      xr && !("get" in xr ? !Wr.__esModule : xr.writable || xr.configurable) || (xr = {
        enumerable: !0,
        get: function() {
          return Wr[or]
        }
      }), Object.defineProperty(rr, mr, xr)
    } : function(rr, Wr, or, mr) {
      void 0 === mr && (mr = or), rr[mr] = Wr[or]
    };

    function zr(rr, Wr) {
      for (var or in rr) "default" === or || Object.prototype.hasOwnProperty.call(Wr, or) || Ur(Wr, rr, or)
    }

    function Dr(rr) {
      var Wr = "function" === typeof Symbol && Symbol.iterator,
        or = Wr && rr[Wr],
        mr = 0;
      if (or) return or.call(rr);
      if (rr && "number" === typeof rr.length) return {
        next: function() {
          return rr && mr >= rr.length && (rr = void 0), {
            value: rr && rr[mr++],
            done: !rr
          }
        }
      };
      throw new TypeError(Wr ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function pr(rr, Wr) {
      var or = "function" === typeof Symbol && rr[Symbol.iterator];
      if (!or) return rr;
      var mr, xr, Vr = or.call(rr),
        Zr = [];
      try {
        for (;
          (void 0 === Wr || Wr-- > 0) && !(mr = Vr.next()).done;) Zr.push(mr.value)
      } catch (dr) {
        xr = {
          error: dr
        }
      } finally {
        try {
          mr && !mr.done && (or = Vr.return) && or.call(Vr)
        } finally {
          if (xr) throw xr.error
        }
      }
      return Zr
    }

    function Kr() {
      for (var rr = [], Wr = 0; Wr < arguments.length; Wr++) rr = rr.concat(pr(arguments[Wr]));
      return rr
    }

    function Lr() {
      for (var rr = 0, Wr = 0, or = arguments.length; Wr < or; Wr++) rr += arguments[Wr].length;
      var mr = Array(rr),
        xr = 0;
      for (Wr = 0; Wr < or; Wr++)
        for (var Vr = arguments[Wr], Zr = 0, dr = Vr.length; Zr < dr; Zr++, xr++) mr[xr] = Vr[Zr];
      return mr
    }

    function lr(rr, Wr, or) {
      if (or || 2 === arguments.length)
        for (var mr, xr = 0, Vr = Wr.length; xr < Vr; xr++) !mr && xr in Wr || (mr || (mr = Array.prototype.slice.call(Wr, 0, xr)), mr[xr] = Wr[xr]);
      return rr.concat(mr || Array.prototype.slice.call(Wr))
    }

    function Qr(rr) {
      return this instanceof Qr ? (this.v = rr, this) : new Qr(rr)
    }

    function Fr(rr, Wr, or) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var mr, xr = or.apply(rr, Wr || []),
        Vr = [];
      return mr = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), Zr("next"), Zr("throw"), Zr("return", (function(rr) {
        return function(Wr) {
          return Promise.resolve(Wr).then(rr, gr)
        }
      })), mr[Symbol.asyncIterator] = function() {
        return this
      }, mr;

      function Zr(rr, Wr) {
        xr[rr] && (mr[rr] = function(Wr) {
          return new Promise((function(or, mr) {
            Vr.push([rr, Wr, or, mr]) > 1 || dr(rr, Wr)
          }))
        }, Wr && (mr[rr] = Wr(mr[rr])))
      }

      function dr(rr, Wr) {
        try {
          (or = xr[rr](Wr)).value instanceof Qr ? Promise.resolve(or.value.v).then(Rr, gr) : Xr(Vr[0][2], or)
        } catch (mr) {
          Xr(Vr[0][3], mr)
        }
        var or
      }

      function Rr(rr) {
        dr("next", rr)
      }

      function gr(rr) {
        dr("throw", rr)
      }

      function Xr(rr, Wr) {
        rr(Wr), Vr.shift(), Vr.length && dr(Vr[0][0], Vr[0][1])
      }
    }

    function ar(rr) {
      var Wr, or;
      return Wr = {}, mr("next"), mr("throw", (function(rr) {
        throw rr
      })), mr("return"), Wr[Symbol.iterator] = function() {
        return this
      }, Wr;

      function mr(mr, xr) {
        Wr[mr] = rr[mr] ? function(Wr) {
          return (or = !or) ? {
            value: Qr(rr[mr](Wr)),
            done: !1
          } : xr ? xr(Wr) : Wr
        } : xr
      }
    }

    function Cr(rr) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Wr, or = rr[Symbol.asyncIterator];
      return or ? or.call(rr) : (rr = Dr(rr), Wr = {}, mr("next"), mr("throw"), mr("return"), Wr[Symbol.asyncIterator] = function() {
        return this
      }, Wr);

      function mr(or) {
        Wr[or] = rr[or] && function(Wr) {
          return new Promise((function(mr, xr) {
            (function(rr, Wr, or, mr) {
              Promise.resolve(mr).then((function(Wr) {
                rr({
                  value: Wr,
                  done: or
                })
              }), Wr)
            })(mr, xr, (Wr = rr[or](Wr)).done, Wr.value)
          }))
        }
      }
    }

    function Ar(rr, Wr) {
      return Object.defineProperty ? Object.defineProperty(rr, "raw", {
        value: Wr
      }) : rr.raw = Wr, rr
    }
    var fr = Object.create ? function(rr, Wr) {
        Object.defineProperty(rr, "default", {
          enumerable: !0,
          value: Wr
        })
      } : function(rr, Wr) {
        rr.default = Wr
      },
      wr = function(rr) {
        return wr = Object.getOwnPropertyNames || function(rr) {
          var Wr = [];
          for (var or in rr) Object.prototype.hasOwnProperty.call(rr, or) && (Wr[Wr.length] = or);
          return Wr
        }, wr(rr)
      };

    function Or(rr) {
      if (rr && rr.__esModule) return rr;
      var Wr = {};
      if (null != rr)
        for (var or = wr(rr), mr = 0; mr < or.length; mr++) "default" !== or[mr] && Ur(Wr, rr, or[mr]);
      return fr(Wr, rr), Wr
    }

    function kr(rr) {
      return rr && rr.__esModule ? rr : {
        default: rr
      }
    }

    function hr(rr, Wr, or, mr) {
      if ("a" === or && !mr) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Wr ? rr !== Wr || !mr : !Wr.has(rr)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === or ? mr : "a" === or ? mr.call(rr) : mr ? mr.value : Wr.get(rr)
    }

    function cr(rr, Wr, or, mr, xr) {
      if ("m" === mr) throw new TypeError("Private method is not writable");
      if ("a" === mr && !xr) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Wr ? rr !== Wr || !xr : !Wr.has(rr)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === mr ? xr.call(rr, or) : xr ? xr.value = or : Wr.set(rr, or), or
    }

    function br(rr, Wr) {
      if (null === Wr || "object" !== typeof Wr && "function" !== typeof Wr) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof rr ? Wr === rr : rr.has(Wr)
    }

    function Gr(rr, Wr, or) {
      if (null !== Wr && void 0 !== Wr) {
        if ("object" !== typeof Wr && "function" !== typeof Wr) throw new TypeError("Object expected.");
        var mr, xr;
        if (or) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          mr = Wr[Symbol.asyncDispose]
        }
        if (void 0 === mr) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          mr = Wr[Symbol.dispose], or && (xr = mr)
        }
        if ("function" !== typeof mr) throw new TypeError("Object not disposable.");
        xr && (mr = function() {
          try {
            xr.call(this)
          } catch (rr) {
            return Promise.reject(rr)
          }
        }), rr.stack.push({
          value: Wr,
          dispose: mr,
          async: or
        })
      } else or && rr.stack.push({
        async: !0
      });
      return Wr
    }
    var tr = "function" === typeof SuppressedError ? SuppressedError : function(rr, Wr, or) {
      var mr = new Error(or);
      return mr.name = "SuppressedError", mr.error = rr, mr.suppressed = Wr, mr
    };

    function er(rr) {
      function Wr(Wr) {
        rr.error = rr.hasError ? new tr(Wr, rr.error, "An error was suppressed during disposal.") : Wr, rr.hasError = !0
      }
      var or, mr = 0;
      return function xr() {
        for (; or = rr.stack.pop();) try {
          if (!or.async && 1 === mr) return mr = 0, rr.stack.push(or), Promise.resolve().then(xr);
          if (or.dispose) {
            var Vr = or.dispose.call(or.value);
            if (or.async) return mr |= 2, Promise.resolve(Vr).then(xr, (function(rr) {
              return Wr(rr), xr()
            }))
          } else mr |= 1
        } catch (Zr) {
          Wr(Zr)
        }
        if (1 === mr) return rr.hasError ? Promise.reject(rr.error) : Promise.resolve();
        if (rr.hasError) throw rr.error
      }()
    }

    function Ir(rr, Wr) {
      return "string" === typeof rr && /^\.\.?\//.test(rr) ? rr.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(rr, or, mr, xr, Vr) {
        return or ? Wr ? ".jsx" : ".js" : !mr || xr && Vr ? mr + xr + "." + Vr.toLowerCase() + "js" : rr
      })) : rr
    }
    const vr = {
      __extends: xr,
      __assign: Vr,
      __rest: Zr,
      __decorate: dr,
      __param: Rr,
      __esDecorate: gr,
      __runInitializers: Xr,
      __propKey: nr,
      __setFunctionName: Sr,
      __metadata: Er,
      __awaiter: Br,
      __generator: Nr,
      __createBinding: Ur,
      __exportStar: zr,
      __values: Dr,
      __read: pr,
      __spread: Kr,
      __spreadArrays: Lr,
      __spreadArray: lr,
      __await: Qr,
      __asyncGenerator: Fr,
      __asyncDelegator: ar,
      __asyncValues: Cr,
      __makeTemplateObject: Ar,
      __importStar: Or,
      __importDefault: kr,
      __classPrivateFieldGet: hr,
      __classPrivateFieldSet: cr,
      __classPrivateFieldIn: br,
      __addDisposableResource: Gr,
      __disposeResources: er,
      __rewriteRelativeImportExtension: Ir
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);