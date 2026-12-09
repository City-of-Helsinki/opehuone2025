(() => {
	var e = {
			873: (e, t, n) => {
				var o = n(325).Symbol;
				e.exports = o;
			},
			932: (e) => {
				e.exports = function (e, t) {
					for (
						var n = -1, o = null == e ? 0 : e.length, r = Array(o);
						++n < o;

					)
						r[n] = t(e[n], n, e);
					return r;
				};
			},
			882: (e) => {
				e.exports = function (e, t, n, o) {
					var r = -1,
						i = null == e ? 0 : e.length;
					for (o && i && (n = e[++r]); ++r < i; )
						n = t(n, e[r], r, e);
					return n;
				};
			},
			74: (e) => {
				e.exports = function (e) {
					return e.split('');
				};
			},
			733: (e) => {
				var t = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
				e.exports = function (e) {
					return e.match(t) || [];
				};
			},
			552: (e, t, n) => {
				var o = n(873),
					r = n(659),
					i = n(350),
					a = o ? o.toStringTag : void 0;
				e.exports = function (e) {
					return null == e
						? void 0 === e
							? '[object Undefined]'
							: '[object Null]'
						: a && a in Object(e)
							? r(e)
							: i(e);
				};
			},
			171: (e) => {
				e.exports = function (e) {
					return function (t) {
						return null == e ? void 0 : e[t];
					};
				};
			},
			160: (e) => {
				e.exports = function (e, t, n) {
					var o = -1,
						r = e.length;
					t < 0 && (t = -t > r ? 0 : r + t),
						(n = n > r ? r : n) < 0 && (n += r),
						(r = t > n ? 0 : (n - t) >>> 0),
						(t >>>= 0);
					for (var i = Array(r); ++o < r; ) i[o] = e[o + t];
					return i;
				};
			},
			556: (e, t, n) => {
				var o = n(873),
					r = n(932),
					i = n(449),
					a = n(394),
					s = o ? o.prototype : void 0,
					l = s ? s.toString : void 0;
				e.exports = function e(t) {
					if ('string' == typeof t) return t;
					if (i(t)) return r(t, e) + '';
					if (a(t)) return l ? l.call(t) : '';
					var n = t + '';
					return '0' == n && 1 / t == -1 / 0 ? '-0' : n;
				};
			},
			754: (e, t, n) => {
				var o = n(160);
				e.exports = function (e, t, n) {
					var r = e.length;
					return (
						(n = void 0 === n ? r : n),
						!t && n >= r ? e : o(e, t, n)
					);
				};
			},
			507: (e, t, n) => {
				var o = n(754),
					r = n(698),
					i = n(912),
					a = n(222);
				e.exports = function (e) {
					return function (t) {
						t = a(t);
						var n = r(t) ? i(t) : void 0,
							s = n ? n[0] : t.charAt(0),
							l = n ? o(n, 1).join('') : t.slice(1);
						return s[e]() + l;
					};
				};
			},
			539: (e, t, n) => {
				var o = n(882),
					r = n(828),
					i = n(645),
					a = RegExp("['’]", 'g');
				e.exports = function (e) {
					return function (t) {
						return o(i(r(t).replace(a, '')), e, '');
					};
				};
			},
			647: (e, t, n) => {
				var o = n(171)({
					À: 'A',
					Á: 'A',
					Â: 'A',
					Ã: 'A',
					Ä: 'A',
					Å: 'A',
					à: 'a',
					á: 'a',
					â: 'a',
					ã: 'a',
					ä: 'a',
					å: 'a',
					Ç: 'C',
					ç: 'c',
					Ð: 'D',
					ð: 'd',
					È: 'E',
					É: 'E',
					Ê: 'E',
					Ë: 'E',
					è: 'e',
					é: 'e',
					ê: 'e',
					ë: 'e',
					Ì: 'I',
					Í: 'I',
					Î: 'I',
					Ï: 'I',
					ì: 'i',
					í: 'i',
					î: 'i',
					ï: 'i',
					Ñ: 'N',
					ñ: 'n',
					Ò: 'O',
					Ó: 'O',
					Ô: 'O',
					Õ: 'O',
					Ö: 'O',
					Ø: 'O',
					ò: 'o',
					ó: 'o',
					ô: 'o',
					õ: 'o',
					ö: 'o',
					ø: 'o',
					Ù: 'U',
					Ú: 'U',
					Û: 'U',
					Ü: 'U',
					ù: 'u',
					ú: 'u',
					û: 'u',
					ü: 'u',
					Ý: 'Y',
					ý: 'y',
					ÿ: 'y',
					Æ: 'Ae',
					æ: 'ae',
					Þ: 'Th',
					þ: 'th',
					ß: 'ss',
					Ā: 'A',
					Ă: 'A',
					Ą: 'A',
					ā: 'a',
					ă: 'a',
					ą: 'a',
					Ć: 'C',
					Ĉ: 'C',
					Ċ: 'C',
					Č: 'C',
					ć: 'c',
					ĉ: 'c',
					ċ: 'c',
					č: 'c',
					Ď: 'D',
					Đ: 'D',
					ď: 'd',
					đ: 'd',
					Ē: 'E',
					Ĕ: 'E',
					Ė: 'E',
					Ę: 'E',
					Ě: 'E',
					ē: 'e',
					ĕ: 'e',
					ė: 'e',
					ę: 'e',
					ě: 'e',
					Ĝ: 'G',
					Ğ: 'G',
					Ġ: 'G',
					Ģ: 'G',
					ĝ: 'g',
					ğ: 'g',
					ġ: 'g',
					ģ: 'g',
					Ĥ: 'H',
					Ħ: 'H',
					ĥ: 'h',
					ħ: 'h',
					Ĩ: 'I',
					Ī: 'I',
					Ĭ: 'I',
					Į: 'I',
					İ: 'I',
					ĩ: 'i',
					ī: 'i',
					ĭ: 'i',
					į: 'i',
					ı: 'i',
					Ĵ: 'J',
					ĵ: 'j',
					Ķ: 'K',
					ķ: 'k',
					ĸ: 'k',
					Ĺ: 'L',
					Ļ: 'L',
					Ľ: 'L',
					Ŀ: 'L',
					Ł: 'L',
					ĺ: 'l',
					ļ: 'l',
					ľ: 'l',
					ŀ: 'l',
					ł: 'l',
					Ń: 'N',
					Ņ: 'N',
					Ň: 'N',
					Ŋ: 'N',
					ń: 'n',
					ņ: 'n',
					ň: 'n',
					ŋ: 'n',
					Ō: 'O',
					Ŏ: 'O',
					Ő: 'O',
					ō: 'o',
					ŏ: 'o',
					ő: 'o',
					Ŕ: 'R',
					Ŗ: 'R',
					Ř: 'R',
					ŕ: 'r',
					ŗ: 'r',
					ř: 'r',
					Ś: 'S',
					Ŝ: 'S',
					Ş: 'S',
					Š: 'S',
					ś: 's',
					ŝ: 's',
					ş: 's',
					š: 's',
					Ţ: 'T',
					Ť: 'T',
					Ŧ: 'T',
					ţ: 't',
					ť: 't',
					ŧ: 't',
					Ũ: 'U',
					Ū: 'U',
					Ŭ: 'U',
					Ů: 'U',
					Ű: 'U',
					Ų: 'U',
					ũ: 'u',
					ū: 'u',
					ŭ: 'u',
					ů: 'u',
					ű: 'u',
					ų: 'u',
					Ŵ: 'W',
					ŵ: 'w',
					Ŷ: 'Y',
					ŷ: 'y',
					Ÿ: 'Y',
					Ź: 'Z',
					Ż: 'Z',
					Ž: 'Z',
					ź: 'z',
					ż: 'z',
					ž: 'z',
					Ĳ: 'IJ',
					ĳ: 'ij',
					Œ: 'Oe',
					œ: 'oe',
					ŉ: "'n",
					ſ: 's',
				});
				e.exports = o;
			},
			840: (e, t, n) => {
				var o =
					'object' == typeof n.g &&
					n.g &&
					n.g.Object === Object &&
					n.g;
				e.exports = o;
			},
			659: (e, t, n) => {
				var o = n(873),
					r = Object.prototype,
					i = r.hasOwnProperty,
					a = r.toString,
					s = o ? o.toStringTag : void 0;
				e.exports = function (e) {
					var t = i.call(e, s),
						n = e[s];
					try {
						e[s] = void 0;
						var o = !0;
					} catch (e) {}
					var r = a.call(e);
					return o && (t ? (e[s] = n) : delete e[s]), r;
				};
			},
			698: (e) => {
				var t = RegExp(
					'[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]'
				);
				e.exports = function (e) {
					return t.test(e);
				};
			},
			434: (e) => {
				var t =
					/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
				e.exports = function (e) {
					return t.test(e);
				};
			},
			350: (e) => {
				var t = Object.prototype.toString;
				e.exports = function (e) {
					return t.call(e);
				};
			},
			325: (e, t, n) => {
				var o = n(840),
					r =
						'object' == typeof self &&
						self &&
						self.Object === Object &&
						self,
					i = o || r || Function('return this')();
				e.exports = i;
			},
			912: (e, t, n) => {
				var o = n(74),
					r = n(698),
					i = n(54);
				e.exports = function (e) {
					return r(e) ? i(e) : o(e);
				};
			},
			54: (e) => {
				var t = '\\ud800-\\udfff',
					n = '[' + t + ']',
					o = '[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]',
					r = '\\ud83c[\\udffb-\\udfff]',
					i = '[^' + t + ']',
					a = '(?:\\ud83c[\\udde6-\\uddff]){2}',
					s = '[\\ud800-\\udbff][\\udc00-\\udfff]',
					l = '(?:' + o + '|' + r + ')?',
					c = '[\\ufe0e\\ufe0f]?',
					u =
						c +
						l +
						'(?:\\u200d(?:' +
						[i, a, s].join('|') +
						')' +
						c +
						l +
						')*',
					d = '(?:' + [i + o + '?', o, a, s, n].join('|') + ')',
					h = RegExp(r + '(?=' + r + ')|' + d + u, 'g');
				e.exports = function (e) {
					return e.match(h) || [];
				};
			},
			225: (e) => {
				var t = '\\ud800-\\udfff',
					n = '\\u2700-\\u27bf',
					o = 'a-z\\xdf-\\xf6\\xf8-\\xff',
					r = 'A-Z\\xc0-\\xd6\\xd8-\\xde',
					i =
						'\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000',
					a = '[' + i + ']',
					s = '\\d+',
					l = '[' + n + ']',
					c = '[' + o + ']',
					u = '[^' + t + i + s + n + o + r + ']',
					d = '(?:\\ud83c[\\udde6-\\uddff]){2}',
					h = '[\\ud800-\\udbff][\\udc00-\\udfff]',
					p = '[' + r + ']',
					f = '(?:' + c + '|' + u + ')',
					g = '(?:' + p + '|' + u + ')',
					m = "(?:['’](?:d|ll|m|re|s|t|ve))?",
					v = "(?:['’](?:D|LL|M|RE|S|T|VE))?",
					b =
						'(?:[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]|\\ud83c[\\udffb-\\udfff])?',
					y = '[\\ufe0e\\ufe0f]?',
					w =
						y +
						b +
						'(?:\\u200d(?:' +
						['[^' + t + ']', d, h].join('|') +
						')' +
						y +
						b +
						')*',
					_ = '(?:' + [l, d, h].join('|') + ')' + w,
					k = RegExp(
						[
							p +
								'?' +
								c +
								'+' +
								m +
								'(?=' +
								[a, p, '$'].join('|') +
								')',
							g +
								'+' +
								v +
								'(?=' +
								[a, p + f, '$'].join('|') +
								')',
							p + '?' + f + '+' + m,
							p + '+' + v,
							'\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])',
							'\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])',
							s,
							_,
						].join('|'),
						'g'
					);
				e.exports = function (e) {
					return e.match(k) || [];
				};
			},
			58: (e, t, n) => {
				var o = n(792),
					r = n(539)(function (e, t, n) {
						return (t = t.toLowerCase()), e + (n ? o(t) : t);
					});
				e.exports = r;
			},
			792: (e, t, n) => {
				var o = n(222),
					r = n(808);
				e.exports = function (e) {
					return r(o(e).toLowerCase());
				};
			},
			828: (e, t, n) => {
				var o = n(647),
					r = n(222),
					i = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
					a = RegExp(
						'[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]',
						'g'
					);
				e.exports = function (e) {
					return (e = r(e)) && e.replace(i, o).replace(a, '');
				};
			},
			449: (e) => {
				var t = Array.isArray;
				e.exports = t;
			},
			346: (e) => {
				e.exports = function (e) {
					return null != e && 'object' == typeof e;
				};
			},
			394: (e, t, n) => {
				var o = n(552),
					r = n(346);
				e.exports = function (e) {
					return (
						'symbol' == typeof e ||
						(r(e) && '[object Symbol]' == o(e))
					);
				};
			},
			222: (e, t, n) => {
				var o = n(556);
				e.exports = function (e) {
					return null == e ? '' : o(e);
				};
			},
			808: (e, t, n) => {
				var o = n(507)('toUpperCase');
				e.exports = o;
			},
			645: (e, t, n) => {
				var o = n(733),
					r = n(434),
					i = n(222),
					a = n(225);
				e.exports = function (e, t, n) {
					return (
						(e = i(e)),
						void 0 === (t = n ? void 0 : t)
							? r(e)
								? a(e)
								: o(e)
							: e.match(t) || []
					);
				};
			},
		},
		t = {};
	function n(o) {
		var r = t[o];
		if (void 0 !== r) return r.exports;
		var i = (t[o] = { exports: {} });
		return e[o](i, i.exports, n), i.exports;
	}
	(n.n = (e) => {
		var t = e && e.__esModule ? () => e.default : () => e;
		return n.d(t, { a: t }), t;
	}),
		(n.d = (e, t) => {
			for (var o in t)
				n.o(t, o) &&
					!n.o(e, o) &&
					Object.defineProperty(e, o, { enumerable: !0, get: t[o] });
		}),
		(n.g = (function () {
			if ('object' == typeof globalThis) return globalThis;
			try {
				return this || new Function('return this')();
			} catch (e) {
				if ('object' == typeof window) return window;
			}
		})()),
		(n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
		(() => {
			'use strict';
			var e = n(58),
				t = n.n(e);
			const o = (e) => {
					const t = document.querySelector('.main-nav'),
						n = t ? t.offsetHeight : 0,
						o =
							'string' == typeof e
								? document.querySelector(e)
								: e;
					o &&
						window.scrollTo({
							top: o.offsetTop - n,
							behavior: 'smooth',
						});
				},
				r = (e) => {
					const t = document.getElementById(e);
					if (!t) throw Error('Cannot find ' + e);
					return JSON.parse(t.innerHTML);
				},
				i = (e) => {
					const t = document.createElement('li');
					return (
						t.classList.add('side-links-list__item'),
						(t.innerHTML = `\n        <a href="${e.url}"\n           class="side-links-list__link"\n           target="_blank">\n            ${e.title}\n        </a>\n        <button class="side-links-list__remove-btn side-links-list__remove-btn--${e.type}"\n                aria-label="Poista tämä linkki"\n                ${'custom' === e.type ? `data-custom-link-name="${e.title}" data-custom-link-url="${e.url}"` : `data-link-url="${e.url}"`}>\n            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">\n              <g fill="none" fill-rule="evenodd">\n                <rect width="24" height="24"></rect>\n                <path fill="currentColor" d="M12,3 C7.02943725,3 3,7.02943725 3,12 C3,16.9705627 7.02943725,21 12,21 C16.9705627,21 21,16.9705627 21,12 C21,7.02943725 16.9705627,3 12,3 Z M15,7.5 L16.5,9 L13.5,12 L16.5,15 L15,16.5 L12,13.5 L9,16.5 L7.5,15 L10.5,12 L7.5,9 L9,7.5 L12,10.5 L15,7.5 Z"></path>\n              </g>\n            </svg>\n        </button>\n    `),
						t
					);
				},
				a = document.querySelector('.side-links-list__edit-link'),
				s = document.querySelector('.side-links-list-box'),
				l = a?.querySelector('span'),
				c = document.querySelector(
					'.side-links-list__reset-btn--final'
				),
				u = document.querySelector('.own-links__submit-btn'),
				d = document.querySelector('#own-link-name'),
				h = document.querySelector('#own-link-url'),
				p = document.querySelector(
					'.own-links__add-new-form-notifications'
				),
				f = document.querySelector('#own-links__add-new-form'),
				g = document.querySelector('#own-links-custom-list'),
				m = document.querySelector('#own-links-empty'),
				v = document.querySelector('#default-links-list'),
				b = document.querySelector('#default-links-empty'),
				y = () => {
					g && m && (m.hidden = g.children.length > 0),
						v && b && (b.hidden = v.children.length > 0);
				},
				w = r('opehuone-variables'),
				_ = ({
					btnClass: e,
					urlAttr: t,
					nameAttr: n = null,
					action: o,
				}) => {
					document.addEventListener('click', (r) => {
						const i = r.target.closest(e);
						if (!i) return;
						if (
							(r.preventDefault(),
							!confirm('Haluatko varmasti poistaa tämän linkin?'))
						)
							return;
						const a = i.getAttribute(t),
							s = n ? i.getAttribute(n) : null,
							l = i.closest('.side-links-list__item');
						l && l.remove(), y();
						const c = {
							action: o,
							userId: w.userId,
							url: a,
							nonce: w.opehuoneNonce,
						};
						s && (c.urlName = s),
							fetch(w.ajaxUrl, {
								method: 'POST',
								headers: {
									'Content-Type':
										'application/x-www-form-urlencoded',
								},
								body: new URLSearchParams(c),
							})
								.then((e) => {
									if (!e.ok)
										throw new Error(
											`HTTP error! Status: ${e.status}`
										);
									return e.json();
								})
								.catch((e) => console.error('AJAX Error:', e));
					});
				},
				k = () => {
					(() => {
						if (!a || !s || !l) return;
						const e = l.textContent;
						a.addEventListener('click', () => {
							s.classList.toggle(
								'side-links-list-box--modification-ongoing'
							),
								(l.textContent =
									l.textContent === e
										? 'Poistu muokkaustilasta'
										: e);
						}),
							s
								.querySelectorAll(
									'.side-links-list__edit-trigger'
								)
								.forEach((e) => {
									e.addEventListener('click', () => {
										s.classList.contains(
											'side-links-list-box--modification-ongoing'
										) || a.click(),
											document
												.querySelector(
													'#own-links-form-wrapper'
												)
												?.scrollIntoView({
													behavior: 'smooth',
													block: 'center',
												});
									});
								});
					})(),
						f &&
							f.addEventListener('submit', (e) => {
								e.preventDefault();
								let t = !0,
									n = d.value.trim();
								const o = h.value.trim();
								n || (t = !1),
									((e) => {
										let t;
										try {
											t = new URL(e);
										} catch (e) {
											return !1;
										}
										return (
											'http:' === t.protocol ||
											'https:' === t.protocol
										);
									})(o) || (t = !1),
									n.length > 50 && (n = n.slice(0, 50)),
									(p.style.display = 'block'),
									t
										? ((p.textContent =
												'Uutta linkkiä lisätään...'),
											u.classList.add('is-disabled'),
											fetch(w.ajaxUrl, {
												method: 'POST',
												headers: {
													'Content-Type':
														'application/x-www-form-urlencoded',
												},
												body: new URLSearchParams({
													action: 'add_new_own_link',
													userId: w.userId,
													urlName: n,
													url: o,
													nonce: w.opehuoneNonce,
												}),
											})
												.then((e) => {
													if (!e.ok)
														throw new Error(
															`HTTP error! Status: ${e.status}`
														);
													return e.json();
												})
												.then((e) => {
													u.classList.remove(
														'is-disabled'
													),
														(d.value = ''),
														(h.value = '');
													const t = e.data;
													if (!t || !t.title)
														throw new Error(
															'Invalid Ajax response: missing link data'
														);
													const n = Array.from(
														g.querySelectorAll(
															'.side-links-list__item'
														)
													);
													let o = !1;
													n.forEach((e) => {
														if (o) return;
														const n = e
															.querySelector(
																'.side-links-list__link'
															)
															.textContent.trim();
														t.title.localeCompare(
															n,
															'fi',
															{
																sensitivity:
																	'base',
															}
														) < 0 &&
															(g.insertBefore(
																i(t),
																e
															),
															(o = !0));
													}),
														o ||
															g.appendChild(i(t)),
														y(),
														setTimeout(() => {
															(p.innerHTML =
																'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M21 7L10 18L4.5 12.5L6 11L10 15L19.5 5.5L21 7Z" fill="black"/></svg> Linkki lisätty.'),
																setTimeout(
																	() => {
																		p.style.display =
																			'none';
																	},
																	3e3
																);
														}, 1e3);
												})
												.catch((e) => {
													console.error(
														'AJAX Error:',
														e
													),
														(p.innerHTML =
															'Tapahtui virhe linkkiä lisättäessä.');
												}))
										: (p.innerHTML =
												'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M18 7.5L13.5 12L18 16.5L16.5 18L12 13.5L7.5 18L6 16.5L10.5 12L6 7.5L7.5 6L12 10.5L16.5 6L18 7.5Z" fill="black"/></svg> Linkin lisääminen ei onnistunut. Annoithan linkille nimen ja osoitteen. Huomaathan, että linkin pitää alkaa joko http:// tai https://.');
							}),
						_({
							btnClass: '.side-links-list__remove-btn--custom',
							urlAttr: 'data-custom-link-url',
							nameAttr: 'data-custom-link-name',
							action: 'remove_custom_link',
						}),
						_({
							btnClass: '.side-links-list__remove-btn--default',
							urlAttr: 'data-link-url',
							action: 'remove_default_link',
						}),
						c &&
							c.addEventListener('click', (e) => {
								e.preventDefault(),
									confirm(
										'Haluatko varmasti palauttaa linkit oletuksiin?'
									) &&
										fetch(w.ajaxUrl, {
											method: 'POST',
											headers: {
												'Content-Type':
													'application/x-www-form-urlencoded',
											},
											body: new URLSearchParams({
												action: 'reset_own_links',
												user_id: w.userId,
												nonce: w.opehuoneNonce,
											}),
										})
											.then((e) => {
												if (!e.ok)
													throw new Error(
														`HTTP error! Status: ${e.status}`
													);
												return e.json();
											})
											.then(() => {
												location.reload();
											})
											.catch((e) =>
												console.error('AJAX Error:', e)
											);
							});
				};
			function x(e, t) {
				var n = Object.keys(e);
				if (Object.getOwnPropertySymbols) {
					var o = Object.getOwnPropertySymbols(e);
					t &&
						(o = o.filter(function (t) {
							return Object.getOwnPropertyDescriptor(e, t)
								.enumerable;
						})),
						n.push.apply(n, o);
				}
				return n;
			}
			function S(e) {
				for (var t = 1; t < arguments.length; t++) {
					var n = null != arguments[t] ? arguments[t] : {};
					t % 2
						? x(Object(n), !0).forEach(function (t) {
								T(e, t, n[t]);
							})
						: Object.getOwnPropertyDescriptors
							? Object.defineProperties(
									e,
									Object.getOwnPropertyDescriptors(n)
								)
							: x(Object(n)).forEach(function (t) {
									Object.defineProperty(
										e,
										t,
										Object.getOwnPropertyDescriptor(n, t)
									);
								});
				}
				return e;
			}
			function E(e) {
				return (
					(E =
						'function' == typeof Symbol &&
						'symbol' == typeof Symbol.iterator
							? function (e) {
									return typeof e;
								}
							: function (e) {
									return e &&
										'function' == typeof Symbol &&
										e.constructor === Symbol &&
										e !== Symbol.prototype
										? 'symbol'
										: typeof e;
								}),
					E(e)
				);
			}
			function T(e, t, n) {
				return (
					t in e
						? Object.defineProperty(e, t, {
								value: n,
								enumerable: !0,
								configurable: !0,
								writable: !0,
							})
						: (e[t] = n),
					e
				);
			}
			function j() {
				return (
					(j =
						Object.assign ||
						function (e) {
							for (var t = 1; t < arguments.length; t++) {
								var n = arguments[t];
								for (var o in n)
									Object.prototype.hasOwnProperty.call(
										n,
										o
									) && (e[o] = n[o]);
							}
							return e;
						}),
					j.apply(this, arguments)
				);
			}
			function L(e) {
				if ('undefined' != typeof window && window.navigator)
					return !!navigator.userAgent.match(e);
			}
			var C = L(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),
				D = L(/Edge/i),
				A = L(/firefox/i),
				I = L(/safari/i) && !L(/chrome/i) && !L(/android/i),
				O = L(/iP(ad|od|hone)/i),
				P = L(/chrome/i) && L(/android/i),
				M = { capture: !1, passive: !1 };
			function N(e, t, n) {
				e.addEventListener(t, n, !C && M);
			}
			function q(e, t, n) {
				e.removeEventListener(t, n, !C && M);
			}
			function Q(e, t) {
				if (t) {
					if (('>' === t[0] && (t = t.substring(1)), e))
						try {
							if (e.matches) return e.matches(t);
							if (e.msMatchesSelector)
								return e.msMatchesSelector(t);
							if (e.webkitMatchesSelector)
								return e.webkitMatchesSelector(t);
						} catch (e) {
							return !1;
						}
					return !1;
				}
			}
			function R(e) {
				return e.host && e !== document && e.host.nodeType
					? e.host
					: e.parentNode;
			}
			function F(e, t, n, o) {
				if (e) {
					n = n || document;
					do {
						if (
							(null != t &&
								('>' === t[0]
									? e.parentNode === n && Q(e, t)
									: Q(e, t))) ||
							(o && e === n)
						)
							return e;
						if (e === n) break;
					} while ((e = R(e)));
				}
				return null;
			}
			var H,
				$ = /\s+/g;
			function B(e, t, n) {
				if (e && t)
					if (e.classList) e.classList[n ? 'add' : 'remove'](t);
					else {
						var o = (' ' + e.className + ' ')
							.replace($, ' ')
							.replace(' ' + t + ' ', ' ');
						e.className = (o + (n ? ' ' + t : '')).replace($, ' ');
					}
			}
			function X(e, t, n) {
				var o = e && e.style;
				if (o) {
					if (void 0 === n)
						return (
							document.defaultView &&
							document.defaultView.getComputedStyle
								? (n = document.defaultView.getComputedStyle(
										e,
										''
									))
								: e.currentStyle && (n = e.currentStyle),
							void 0 === t ? n : n[t]
						);
					t in o ||
						-1 !== t.indexOf('webkit') ||
						(t = '-webkit-' + t),
						(o[t] = n + ('string' == typeof n ? '' : 'px'));
				}
			}
			function U(e, t) {
				var n = '';
				if ('string' == typeof e) n = e;
				else
					do {
						var o = X(e, 'transform');
						o && 'none' !== o && (n = o + ' ' + n);
					} while (!t && (e = e.parentNode));
				var r =
					window.DOMMatrix ||
					window.WebKitCSSMatrix ||
					window.CSSMatrix ||
					window.MSCSSMatrix;
				return r && new r(n);
			}
			function z(e, t, n) {
				if (e) {
					var o = e.getElementsByTagName(t),
						r = 0,
						i = o.length;
					if (n) for (; r < i; r++) n(o[r], r);
					return o;
				}
				return [];
			}
			function Y() {
				return document.scrollingElement || document.documentElement;
			}
			function W(e, t, n, o, r) {
				if (e.getBoundingClientRect || e === window) {
					var i, a, s, l, c, u, d;
					if (
						(e !== window && e.parentNode && e !== Y()
							? ((a = (i = e.getBoundingClientRect()).top),
								(s = i.left),
								(l = i.bottom),
								(c = i.right),
								(u = i.height),
								(d = i.width))
							: ((a = 0),
								(s = 0),
								(l = window.innerHeight),
								(c = window.innerWidth),
								(u = window.innerHeight),
								(d = window.innerWidth)),
						(t || n) &&
							e !== window &&
							((r = r || e.parentNode), !C))
					)
						do {
							if (
								r &&
								r.getBoundingClientRect &&
								('none' !== X(r, 'transform') ||
									(n && 'static' !== X(r, 'position')))
							) {
								var h = r.getBoundingClientRect();
								(a -=
									h.top + parseInt(X(r, 'border-top-width'))),
									(s -=
										h.left +
										parseInt(X(r, 'border-left-width'))),
									(l = a + i.height),
									(c = s + i.width);
								break;
							}
						} while ((r = r.parentNode));
					if (o && e !== window) {
						var p = U(r || e),
							f = p && p.a,
							g = p && p.d;
						p &&
							((l = (a /= g) + (u /= g)),
							(c = (s /= f) + (d /= f)));
					}
					return {
						top: a,
						left: s,
						bottom: l,
						right: c,
						width: d,
						height: u,
					};
				}
			}
			function G(e, t, n) {
				for (var o = ee(e, !0), r = W(e)[t]; o; ) {
					var i = W(o)[n];
					if (!('top' === n || 'left' === n ? r >= i : r <= i))
						return o;
					if (o === Y()) break;
					o = ee(o, !1);
				}
				return !1;
			}
			function Z(e, t, n, o) {
				for (var r = 0, i = 0, a = e.children; i < a.length; ) {
					if (
						'none' !== a[i].style.display &&
						a[i] !== ot.ghost &&
						(o || a[i] !== ot.dragged) &&
						F(a[i], n.draggable, e, !1)
					) {
						if (r === t) return a[i];
						r++;
					}
					i++;
				}
				return null;
			}
			function V(e, t) {
				for (
					var n = e.lastElementChild;
					n &&
					(n === ot.ghost ||
						'none' === X(n, 'display') ||
						(t && !Q(n, t)));

				)
					n = n.previousElementSibling;
				return n || null;
			}
			function J(e, t) {
				var n = 0;
				if (!e || !e.parentNode) return -1;
				for (; (e = e.previousElementSibling); )
					'TEMPLATE' === e.nodeName.toUpperCase() ||
						e === ot.clone ||
						(t && !Q(e, t)) ||
						n++;
				return n;
			}
			function K(e) {
				var t = 0,
					n = 0,
					o = Y();
				if (e)
					do {
						var r = U(e),
							i = r.a,
							a = r.d;
						(t += e.scrollLeft * i), (n += e.scrollTop * a);
					} while (e !== o && (e = e.parentNode));
				return [t, n];
			}
			function ee(e, t) {
				if (!e || !e.getBoundingClientRect) return Y();
				var n = e,
					o = !1;
				do {
					if (
						n.clientWidth < n.scrollWidth ||
						n.clientHeight < n.scrollHeight
					) {
						var r = X(n);
						if (
							(n.clientWidth < n.scrollWidth &&
								('auto' == r.overflowX ||
									'scroll' == r.overflowX)) ||
							(n.clientHeight < n.scrollHeight &&
								('auto' == r.overflowY ||
									'scroll' == r.overflowY))
						) {
							if (!n.getBoundingClientRect || n === document.body)
								return Y();
							if (o || t) return n;
							o = !0;
						}
					}
				} while ((n = n.parentNode));
				return Y();
			}
			function te(e, t) {
				return (
					Math.round(e.top) === Math.round(t.top) &&
					Math.round(e.left) === Math.round(t.left) &&
					Math.round(e.height) === Math.round(t.height) &&
					Math.round(e.width) === Math.round(t.width)
				);
			}
			function ne(e, t) {
				return function () {
					if (!H) {
						var n = arguments;
						1 === n.length ? e.call(this, n[0]) : e.apply(this, n),
							(H = setTimeout(function () {
								H = void 0;
							}, t));
					}
				};
			}
			function oe(e, t, n) {
				(e.scrollLeft += t), (e.scrollTop += n);
			}
			function re(e) {
				var t = window.Polymer,
					n = window.jQuery || window.Zepto;
				return t && t.dom
					? t.dom(e).cloneNode(!0)
					: n
						? n(e).clone(!0)[0]
						: e.cloneNode(!0);
			}
			function ie(e, t, n) {
				var o = {};
				return (
					Array.from(e.children).forEach(function (r) {
						var i, a, s, l;
						if (
							F(r, t.draggable, e, !1) &&
							!r.animated &&
							r !== n
						) {
							var c = W(r);
							(o.left = Math.min(
								null !== (i = o.left) && void 0 !== i
									? i
									: 1 / 0,
								c.left
							)),
								(o.top = Math.min(
									null !== (a = o.top) && void 0 !== a
										? a
										: 1 / 0,
									c.top
								)),
								(o.right = Math.max(
									null !== (s = o.right) && void 0 !== s
										? s
										: -1 / 0,
									c.right
								)),
								(o.bottom = Math.max(
									null !== (l = o.bottom) && void 0 !== l
										? l
										: -1 / 0,
									c.bottom
								));
						}
					}),
					(o.width = o.right - o.left),
					(o.height = o.bottom - o.top),
					(o.x = o.left),
					(o.y = o.top),
					o
				);
			}
			var ae = 'Sortable' + new Date().getTime();
			var se = [],
				le = { initializeByDefault: !0 },
				ce = {
					mount: function (e) {
						for (var t in le)
							le.hasOwnProperty(t) && !(t in e) && (e[t] = le[t]);
						se.forEach(function (t) {
							if (t.pluginName === e.pluginName)
								throw 'Sortable: Cannot mount plugin '.concat(
									e.pluginName,
									' more than once'
								);
						}),
							se.push(e);
					},
					pluginEvent: function (e, t, n) {
						var o = this;
						(this.eventCanceled = !1),
							(n.cancel = function () {
								o.eventCanceled = !0;
							});
						var r = e + 'Global';
						se.forEach(function (o) {
							t[o.pluginName] &&
								(t[o.pluginName][r] &&
									t[o.pluginName][r](S({ sortable: t }, n)),
								t.options[o.pluginName] &&
									t[o.pluginName][e] &&
									t[o.pluginName][e](S({ sortable: t }, n)));
						});
					},
					initializePlugins: function (e, t, n, o) {
						for (var r in (se.forEach(function (o) {
							var r = o.pluginName;
							if (e.options[r] || o.initializeByDefault) {
								var i = new o(e, t, e.options);
								(i.sortable = e),
									(i.options = e.options),
									(e[r] = i),
									j(n, i.defaults);
							}
						}),
						e.options))
							if (e.options.hasOwnProperty(r)) {
								var i = this.modifyOption(e, r, e.options[r]);
								void 0 !== i && (e.options[r] = i);
							}
					},
					getEventProperties: function (e, t) {
						var n = {};
						return (
							se.forEach(function (o) {
								'function' == typeof o.eventProperties &&
									j(
										n,
										o.eventProperties.call(
											t[o.pluginName],
											e
										)
									);
							}),
							n
						);
					},
					modifyOption: function (e, t, n) {
						var o;
						return (
							se.forEach(function (r) {
								e[r.pluginName] &&
									r.optionListeners &&
									'function' == typeof r.optionListeners[t] &&
									(o = r.optionListeners[t].call(
										e[r.pluginName],
										n
									));
							}),
							o
						);
					},
				};
			var ue = ['evt'],
				de = function (e, t) {
					var n =
							arguments.length > 2 && void 0 !== arguments[2]
								? arguments[2]
								: {},
						o = n.evt,
						r = (function (e, t) {
							if (null == e) return {};
							var n,
								o,
								r = (function (e, t) {
									if (null == e) return {};
									var n,
										o,
										r = {},
										i = Object.keys(e);
									for (o = 0; o < i.length; o++)
										(n = i[o]),
											t.indexOf(n) >= 0 || (r[n] = e[n]);
									return r;
								})(e, t);
							if (Object.getOwnPropertySymbols) {
								var i = Object.getOwnPropertySymbols(e);
								for (o = 0; o < i.length; o++)
									(n = i[o]),
										t.indexOf(n) >= 0 ||
											(Object.prototype.propertyIsEnumerable.call(
												e,
												n
											) &&
												(r[n] = e[n]));
							}
							return r;
						})(n, ue);
					ce.pluginEvent.bind(ot)(
						e,
						t,
						S(
							{
								dragEl: pe,
								parentEl: fe,
								ghostEl: ge,
								rootEl: me,
								nextEl: ve,
								lastDownEl: be,
								cloneEl: ye,
								cloneHidden: we,
								dragStarted: Oe,
								putSortable: Te,
								activeSortable: ot.active,
								originalEvent: o,
								oldIndex: _e,
								oldDraggableIndex: xe,
								newIndex: ke,
								newDraggableIndex: Se,
								hideGhostForTarget: Ke,
								unhideGhostForTarget: et,
								cloneNowHidden: function () {
									we = !0;
								},
								cloneNowShown: function () {
									we = !1;
								},
								dispatchSortableEvent: function (e) {
									he({
										sortable: t,
										name: e,
										originalEvent: o,
									});
								},
							},
							r
						)
					);
				};
			function he(e) {
				!(function (e) {
					var t = e.sortable,
						n = e.rootEl,
						o = e.name,
						r = e.targetEl,
						i = e.cloneEl,
						a = e.toEl,
						s = e.fromEl,
						l = e.oldIndex,
						c = e.newIndex,
						u = e.oldDraggableIndex,
						d = e.newDraggableIndex,
						h = e.originalEvent,
						p = e.putSortable,
						f = e.extraEventProperties;
					if ((t = t || (n && n[ae]))) {
						var g,
							m = t.options,
							v = 'on' + o.charAt(0).toUpperCase() + o.substr(1);
						!window.CustomEvent || C || D
							? (g = document.createEvent('Event')).initEvent(
									o,
									!0,
									!0
								)
							: (g = new CustomEvent(o, {
									bubbles: !0,
									cancelable: !0,
								})),
							(g.to = a || n),
							(g.from = s || n),
							(g.item = r || n),
							(g.clone = i),
							(g.oldIndex = l),
							(g.newIndex = c),
							(g.oldDraggableIndex = u),
							(g.newDraggableIndex = d),
							(g.originalEvent = h),
							(g.pullMode = p ? p.lastPutMode : void 0);
						var b = S(S({}, f), ce.getEventProperties(o, t));
						for (var y in b) g[y] = b[y];
						n && n.dispatchEvent(g), m[v] && m[v].call(t, g);
					}
				})(
					S(
						{
							putSortable: Te,
							cloneEl: ye,
							targetEl: pe,
							rootEl: me,
							oldIndex: _e,
							oldDraggableIndex: xe,
							newIndex: ke,
							newDraggableIndex: Se,
						},
						e
					)
				);
			}
			var pe,
				fe,
				ge,
				me,
				ve,
				be,
				ye,
				we,
				_e,
				ke,
				xe,
				Se,
				Ee,
				Te,
				je,
				Le,
				Ce,
				De,
				Ae,
				Ie,
				Oe,
				Pe,
				Me,
				Ne,
				qe,
				Qe = !1,
				Re = !1,
				Fe = [],
				He = !1,
				$e = !1,
				Be = [],
				Xe = !1,
				Ue = [],
				ze = 'undefined' != typeof document,
				Ye = O,
				We = D || C ? 'cssFloat' : 'float',
				Ge =
					ze &&
					!P &&
					!O &&
					'draggable' in document.createElement('div'),
				Ze = (function () {
					if (ze) {
						if (C) return !1;
						var e = document.createElement('x');
						return (
							(e.style.cssText = 'pointer-events:auto'),
							'auto' === e.style.pointerEvents
						);
					}
				})(),
				Ve = function (e, t) {
					var n = X(e),
						o =
							parseInt(n.width) -
							parseInt(n.paddingLeft) -
							parseInt(n.paddingRight) -
							parseInt(n.borderLeftWidth) -
							parseInt(n.borderRightWidth),
						r = Z(e, 0, t),
						i = Z(e, 1, t),
						a = r && X(r),
						s = i && X(i),
						l =
							a &&
							parseInt(a.marginLeft) +
								parseInt(a.marginRight) +
								W(r).width,
						c =
							s &&
							parseInt(s.marginLeft) +
								parseInt(s.marginRight) +
								W(i).width;
					if ('flex' === n.display)
						return 'column' === n.flexDirection ||
							'column-reverse' === n.flexDirection
							? 'vertical'
							: 'horizontal';
					if ('grid' === n.display)
						return n.gridTemplateColumns.split(' ').length <= 1
							? 'vertical'
							: 'horizontal';
					if (r && a.float && 'none' !== a.float) {
						var u = 'left' === a.float ? 'left' : 'right';
						return !i || ('both' !== s.clear && s.clear !== u)
							? 'horizontal'
							: 'vertical';
					}
					return r &&
						('block' === a.display ||
							'flex' === a.display ||
							'table' === a.display ||
							'grid' === a.display ||
							(l >= o && 'none' === n[We]) ||
							(i && 'none' === n[We] && l + c > o))
						? 'vertical'
						: 'horizontal';
				},
				Je = function (e) {
					function t(e, n) {
						return function (o, r, i, a) {
							var s =
								o.options.group.name &&
								r.options.group.name &&
								o.options.group.name === r.options.group.name;
							if (null == e && (n || s)) return !0;
							if (null == e || !1 === e) return !1;
							if (n && 'clone' === e) return e;
							if ('function' == typeof e)
								return t(e(o, r, i, a), n)(o, r, i, a);
							var l = (n ? o : r).options.group.name;
							return (
								!0 === e ||
								('string' == typeof e && e === l) ||
								(e.join && e.indexOf(l) > -1)
							);
						};
					}
					var n = {},
						o = e.group;
					(o && 'object' == E(o)) || (o = { name: o }),
						(n.name = o.name),
						(n.checkPull = t(o.pull, !0)),
						(n.checkPut = t(o.put)),
						(n.revertClone = o.revertClone),
						(e.group = n);
				},
				Ke = function () {
					!Ze && ge && X(ge, 'display', 'none');
				},
				et = function () {
					!Ze && ge && X(ge, 'display', '');
				};
			ze &&
				!P &&
				document.addEventListener(
					'click',
					function (e) {
						if (Re)
							return (
								e.preventDefault(),
								e.stopPropagation && e.stopPropagation(),
								e.stopImmediatePropagation &&
									e.stopImmediatePropagation(),
								(Re = !1),
								!1
							);
					},
					!0
				);
			var tt = function (e) {
					if (pe) {
						var t = (function (e, t) {
							var n;
							return (
								Fe.some(function (o) {
									var r = o[ae].options.emptyInsertThreshold;
									if (r && !V(o)) {
										var i = W(o),
											a =
												e >= i.left - r &&
												e <= i.right + r,
											s =
												t >= i.top - r &&
												t <= i.bottom + r;
										return a && s ? (n = o) : void 0;
									}
								}),
								n
							);
						})(
							(e = e.touches ? e.touches[0] : e).clientX,
							e.clientY
						);
						if (t) {
							var n = {};
							for (var o in e)
								e.hasOwnProperty(o) && (n[o] = e[o]);
							(n.target = n.rootEl = t),
								(n.preventDefault = void 0),
								(n.stopPropagation = void 0),
								t[ae]._onDragOver(n);
						}
					}
				},
				nt = function (e) {
					pe && pe.parentNode[ae]._isOutsideThisEl(e.target);
				};
			function ot(e, t) {
				if (!e || !e.nodeType || 1 !== e.nodeType)
					throw 'Sortable: `el` must be an HTMLElement, not '.concat(
						{}.toString.call(e)
					);
				(this.el = e), (this.options = t = j({}, t)), (e[ae] = this);
				var n,
					o,
					r = {
						group: null,
						sort: !0,
						disabled: !1,
						store: null,
						handle: null,
						draggable: /^[uo]l$/i.test(e.nodeName) ? '>li' : '>*',
						swapThreshold: 1,
						invertSwap: !1,
						invertedSwapThreshold: null,
						removeCloneOnHide: !0,
						direction: function () {
							return Ve(e, this.options);
						},
						ghostClass: 'sortable-ghost',
						chosenClass: 'sortable-chosen',
						dragClass: 'sortable-drag',
						ignore: 'a, img',
						filter: null,
						preventOnFilter: !0,
						animation: 0,
						easing: null,
						setData: function (e, t) {
							e.setData('Text', t.textContent);
						},
						dropBubble: !1,
						dragoverBubble: !1,
						dataIdAttr: 'data-id',
						delay: 0,
						delayOnTouchOnly: !1,
						touchStartThreshold:
							(Number.parseInt ? Number : window).parseInt(
								window.devicePixelRatio,
								10
							) || 1,
						forceFallback: !1,
						fallbackClass: 'sortable-fallback',
						fallbackOnBody: !1,
						fallbackTolerance: 0,
						fallbackOffset: { x: 0, y: 0 },
						supportPointer:
							!1 !== ot.supportPointer &&
							'PointerEvent' in window &&
							(!I || O),
						emptyInsertThreshold: 5,
					};
				for (var i in (ce.initializePlugins(this, e, r), r))
					!(i in t) && (t[i] = r[i]);
				for (var a in (Je(t), this))
					'_' === a.charAt(0) &&
						'function' == typeof this[a] &&
						(this[a] = this[a].bind(this));
				(this.nativeDraggable = !t.forceFallback && Ge),
					this.nativeDraggable &&
						(this.options.touchStartThreshold = 1),
					t.supportPointer
						? N(e, 'pointerdown', this._onTapStart)
						: (N(e, 'mousedown', this._onTapStart),
							N(e, 'touchstart', this._onTapStart)),
					this.nativeDraggable &&
						(N(e, 'dragover', this), N(e, 'dragenter', this)),
					Fe.push(this.el),
					t.store &&
						t.store.get &&
						this.sort(t.store.get(this) || []),
					j(
						this,
						((o = []),
						{
							captureAnimationState: function () {
								(o = []),
									this.options.animation &&
										[].slice
											.call(this.el.children)
											.forEach(function (e) {
												if (
													'none' !==
														X(e, 'display') &&
													e !== ot.ghost
												) {
													o.push({
														target: e,
														rect: W(e),
													});
													var t = S(
														{},
														o[o.length - 1].rect
													);
													if (
														e.thisAnimationDuration
													) {
														var n = U(e, !0);
														n &&
															((t.top -= n.f),
															(t.left -= n.e));
													}
													e.fromRect = t;
												}
											});
							},
							addAnimationState: function (e) {
								o.push(e);
							},
							removeAnimationState: function (e) {
								o.splice(
									(function (e, t) {
										for (var n in e)
											if (e.hasOwnProperty(n))
												for (var o in t)
													if (
														t.hasOwnProperty(o) &&
														t[o] === e[n][o]
													)
														return Number(n);
										return -1;
									})(o, { target: e }),
									1
								);
							},
							animateAll: function (e) {
								var t = this;
								if (!this.options.animation)
									return (
										clearTimeout(n),
										void ('function' == typeof e && e())
									);
								var r = !1,
									i = 0;
								o.forEach(function (e) {
									var n = 0,
										o = e.target,
										a = o.fromRect,
										s = W(o),
										l = o.prevFromRect,
										c = o.prevToRect,
										u = e.rect,
										d = U(o, !0);
									d && ((s.top -= d.f), (s.left -= d.e)),
										(o.toRect = s),
										o.thisAnimationDuration &&
											te(l, s) &&
											!te(a, s) &&
											(u.top - s.top) /
												(u.left - s.left) ==
												(a.top - s.top) /
													(a.left - s.left) &&
											(n = (function (e, t, n, o) {
												return (
													(Math.sqrt(
														Math.pow(
															t.top - e.top,
															2
														) +
															Math.pow(
																t.left - e.left,
																2
															)
													) /
														Math.sqrt(
															Math.pow(
																t.top - n.top,
																2
															) +
																Math.pow(
																	t.left -
																		n.left,
																	2
																)
														)) *
													o.animation
												);
											})(u, l, c, t.options)),
										te(s, a) ||
											((o.prevFromRect = a),
											(o.prevToRect = s),
											n || (n = t.options.animation),
											t.animate(o, u, s, n)),
										n &&
											((r = !0),
											(i = Math.max(i, n)),
											clearTimeout(o.animationResetTimer),
											(o.animationResetTimer = setTimeout(
												function () {
													(o.animationTime = 0),
														(o.prevFromRect = null),
														(o.fromRect = null),
														(o.prevToRect = null),
														(o.thisAnimationDuration =
															null);
												},
												n
											)),
											(o.thisAnimationDuration = n));
								}),
									clearTimeout(n),
									r
										? (n = setTimeout(function () {
												'function' == typeof e && e();
											}, i))
										: 'function' == typeof e && e(),
									(o = []);
							},
							animate: function (e, t, n, o) {
								if (o) {
									X(e, 'transition', ''),
										X(e, 'transform', '');
									var r = U(this.el),
										i = r && r.a,
										a = r && r.d,
										s = (t.left - n.left) / (i || 1),
										l = (t.top - n.top) / (a || 1);
									(e.animatingX = !!s),
										(e.animatingY = !!l),
										X(
											e,
											'transform',
											'translate3d(' +
												s +
												'px,' +
												l +
												'px,0)'
										),
										(this.forRepaintDummy = (function (e) {
											return e.offsetWidth;
										})(e)),
										X(
											e,
											'transition',
											'transform ' +
												o +
												'ms' +
												(this.options.easing
													? ' ' + this.options.easing
													: '')
										),
										X(e, 'transform', 'translate3d(0,0,0)'),
										'number' == typeof e.animated &&
											clearTimeout(e.animated),
										(e.animated = setTimeout(function () {
											X(e, 'transition', ''),
												X(e, 'transform', ''),
												(e.animated = !1),
												(e.animatingX = !1),
												(e.animatingY = !1);
										}, o));
								}
							},
						})
					);
			}
			function rt(e, t, n, o, r, i, a, s) {
				var l,
					c,
					u = e[ae],
					d = u.options.onMove;
				return (
					!window.CustomEvent || C || D
						? (l = document.createEvent('Event')).initEvent(
								'move',
								!0,
								!0
							)
						: (l = new CustomEvent('move', {
								bubbles: !0,
								cancelable: !0,
							})),
					(l.to = t),
					(l.from = e),
					(l.dragged = n),
					(l.draggedRect = o),
					(l.related = r || t),
					(l.relatedRect = i || W(t)),
					(l.willInsertAfter = s),
					(l.originalEvent = a),
					e.dispatchEvent(l),
					d && (c = d.call(u, l, a)),
					c
				);
			}
			function it(e) {
				e.draggable = !1;
			}
			function at() {
				Xe = !1;
			}
			function st(e) {
				for (
					var t =
							e.tagName +
							e.className +
							e.src +
							e.href +
							e.textContent,
						n = t.length,
						o = 0;
					n--;

				)
					o += t.charCodeAt(n);
				return o.toString(36);
			}
			function lt(e) {
				return setTimeout(e, 0);
			}
			function ct(e) {
				return clearTimeout(e);
			}
			(ot.prototype = {
				constructor: ot,
				_isOutsideThisEl: function (e) {
					this.el.contains(e) || e === this.el || (Pe = null);
				},
				_getDirection: function (e, t) {
					return 'function' == typeof this.options.direction
						? this.options.direction.call(this, e, t, pe)
						: this.options.direction;
				},
				_onTapStart: function (e) {
					if (e.cancelable) {
						var t = this,
							n = this.el,
							o = this.options,
							r = o.preventOnFilter,
							i = e.type,
							a =
								(e.touches && e.touches[0]) ||
								(e.pointerType &&
									'touch' === e.pointerType &&
									e),
							s = (a || e).target,
							l =
								(e.target.shadowRoot &&
									((e.path && e.path[0]) ||
										(e.composedPath &&
											e.composedPath()[0]))) ||
								s,
							c = o.filter;
						if (
							((function (e) {
								Ue.length = 0;
								for (
									var t = e.getElementsByTagName('input'),
										n = t.length;
									n--;

								) {
									var o = t[n];
									o.checked && Ue.push(o);
								}
							})(n),
							!pe &&
								!(
									(/mousedown|pointerdown/.test(i) &&
										0 !== e.button) ||
									o.disabled
								) &&
								!l.isContentEditable &&
								(this.nativeDraggable ||
									!I ||
									!s ||
									'SELECT' !== s.tagName.toUpperCase()) &&
								!(
									((s = F(s, o.draggable, n, !1)) &&
										s.animated) ||
									be === s
								))
						) {
							if (
								((_e = J(s)),
								(xe = J(s, o.draggable)),
								'function' == typeof c)
							) {
								if (c.call(this, e, s, this))
									return (
										he({
											sortable: t,
											rootEl: l,
											name: 'filter',
											targetEl: s,
											toEl: n,
											fromEl: n,
										}),
										de('filter', t, { evt: e }),
										void (r && e.preventDefault())
									);
							} else if (
								c &&
								(c = c.split(',').some(function (o) {
									if ((o = F(l, o.trim(), n, !1)))
										return (
											he({
												sortable: t,
												rootEl: o,
												name: 'filter',
												targetEl: s,
												fromEl: n,
												toEl: n,
											}),
											de('filter', t, { evt: e }),
											!0
										);
								}))
							)
								return void (r && e.preventDefault());
							(o.handle && !F(l, o.handle, n, !1)) ||
								this._prepareDragStart(e, a, s);
						}
					}
				},
				_prepareDragStart: function (e, t, n) {
					var o,
						r = this,
						i = r.el,
						a = r.options,
						s = i.ownerDocument;
					if (n && !pe && n.parentNode === i) {
						var l = W(n);
						if (
							((me = i),
							(fe = (pe = n).parentNode),
							(ve = pe.nextSibling),
							(be = n),
							(Ee = a.group),
							(ot.dragged = pe),
							(je = {
								target: pe,
								clientX: (t || e).clientX,
								clientY: (t || e).clientY,
							}),
							(Ae = je.clientX - l.left),
							(Ie = je.clientY - l.top),
							(this._lastX = (t || e).clientX),
							(this._lastY = (t || e).clientY),
							(pe.style['will-change'] = 'all'),
							(o = function () {
								de('delayEnded', r, { evt: e }),
									ot.eventCanceled
										? r._onDrop()
										: (r._disableDelayedDragEvents(),
											!A &&
												r.nativeDraggable &&
												(pe.draggable = !0),
											r._triggerDragStart(e, t),
											he({
												sortable: r,
												name: 'choose',
												originalEvent: e,
											}),
											B(pe, a.chosenClass, !0));
							}),
							a.ignore.split(',').forEach(function (e) {
								z(pe, e.trim(), it);
							}),
							N(s, 'dragover', tt),
							N(s, 'mousemove', tt),
							N(s, 'touchmove', tt),
							a.supportPointer
								? (N(s, 'pointerup', r._onDrop),
									!this.nativeDraggable &&
										N(s, 'pointercancel', r._onDrop))
								: (N(s, 'mouseup', r._onDrop),
									N(s, 'touchend', r._onDrop),
									N(s, 'touchcancel', r._onDrop)),
							A &&
								this.nativeDraggable &&
								((this.options.touchStartThreshold = 4),
								(pe.draggable = !0)),
							de('delayStart', this, { evt: e }),
							!a.delay ||
								(a.delayOnTouchOnly && !t) ||
								(this.nativeDraggable && (D || C)))
						)
							o();
						else {
							if (ot.eventCanceled) return void this._onDrop();
							a.supportPointer
								? (N(s, 'pointerup', r._disableDelayedDrag),
									N(
										s,
										'pointercancel',
										r._disableDelayedDrag
									))
								: (N(s, 'mouseup', r._disableDelayedDrag),
									N(s, 'touchend', r._disableDelayedDrag),
									N(s, 'touchcancel', r._disableDelayedDrag)),
								N(
									s,
									'mousemove',
									r._delayedDragTouchMoveHandler
								),
								N(
									s,
									'touchmove',
									r._delayedDragTouchMoveHandler
								),
								a.supportPointer &&
									N(
										s,
										'pointermove',
										r._delayedDragTouchMoveHandler
									),
								(r._dragStartTimer = setTimeout(o, a.delay));
						}
					}
				},
				_delayedDragTouchMoveHandler: function (e) {
					var t = e.touches ? e.touches[0] : e;
					Math.max(
						Math.abs(t.clientX - this._lastX),
						Math.abs(t.clientY - this._lastY)
					) >=
						Math.floor(
							this.options.touchStartThreshold /
								((this.nativeDraggable &&
									window.devicePixelRatio) ||
									1)
						) && this._disableDelayedDrag();
				},
				_disableDelayedDrag: function () {
					pe && it(pe),
						clearTimeout(this._dragStartTimer),
						this._disableDelayedDragEvents();
				},
				_disableDelayedDragEvents: function () {
					var e = this.el.ownerDocument;
					q(e, 'mouseup', this._disableDelayedDrag),
						q(e, 'touchend', this._disableDelayedDrag),
						q(e, 'touchcancel', this._disableDelayedDrag),
						q(e, 'pointerup', this._disableDelayedDrag),
						q(e, 'pointercancel', this._disableDelayedDrag),
						q(e, 'mousemove', this._delayedDragTouchMoveHandler),
						q(e, 'touchmove', this._delayedDragTouchMoveHandler),
						q(e, 'pointermove', this._delayedDragTouchMoveHandler);
				},
				_triggerDragStart: function (e, t) {
					(t = t || ('touch' == e.pointerType && e)),
						!this.nativeDraggable || t
							? this.options.supportPointer
								? N(document, 'pointermove', this._onTouchMove)
								: N(
										document,
										t ? 'touchmove' : 'mousemove',
										this._onTouchMove
									)
							: (N(pe, 'dragend', this),
								N(me, 'dragstart', this._onDragStart));
					try {
						document.selection
							? lt(function () {
									document.selection.empty();
								})
							: window.getSelection().removeAllRanges();
					} catch (e) {}
				},
				_dragStarted: function (e, t) {
					if (((Qe = !1), me && pe)) {
						de('dragStarted', this, { evt: t }),
							this.nativeDraggable && N(document, 'dragover', nt);
						var n = this.options;
						!e && B(pe, n.dragClass, !1),
							B(pe, n.ghostClass, !0),
							(ot.active = this),
							e && this._appendGhost(),
							he({
								sortable: this,
								name: 'start',
								originalEvent: t,
							});
					} else this._nulling();
				},
				_emulateDragOver: function () {
					if (Le) {
						(this._lastX = Le.clientX),
							(this._lastY = Le.clientY),
							Ke();
						for (
							var e = document.elementFromPoint(
									Le.clientX,
									Le.clientY
								),
								t = e;
							e &&
							e.shadowRoot &&
							(e = e.shadowRoot.elementFromPoint(
								Le.clientX,
								Le.clientY
							)) !== t;

						)
							t = e;
						if ((pe.parentNode[ae]._isOutsideThisEl(e), t))
							do {
								if (
									t[ae] &&
									t[ae]._onDragOver({
										clientX: Le.clientX,
										clientY: Le.clientY,
										target: e,
										rootEl: t,
									}) &&
									!this.options.dragoverBubble
								)
									break;
								e = t;
							} while ((t = R(t)));
						et();
					}
				},
				_onTouchMove: function (e) {
					if (je) {
						var t = this.options,
							n = t.fallbackTolerance,
							o = t.fallbackOffset,
							r = e.touches ? e.touches[0] : e,
							i = ge && U(ge, !0),
							a = ge && i && i.a,
							s = ge && i && i.d,
							l = Ye && qe && K(qe),
							c =
								(r.clientX - je.clientX + o.x) / (a || 1) +
								(l ? l[0] - Be[0] : 0) / (a || 1),
							u =
								(r.clientY - je.clientY + o.y) / (s || 1) +
								(l ? l[1] - Be[1] : 0) / (s || 1);
						if (!ot.active && !Qe) {
							if (
								n &&
								Math.max(
									Math.abs(r.clientX - this._lastX),
									Math.abs(r.clientY - this._lastY)
								) < n
							)
								return;
							this._onDragStart(e, !0);
						}
						if (ge) {
							i
								? ((i.e += c - (Ce || 0)),
									(i.f += u - (De || 0)))
								: (i = { a: 1, b: 0, c: 0, d: 1, e: c, f: u });
							var d = 'matrix('
								.concat(i.a, ',')
								.concat(i.b, ',')
								.concat(i.c, ',')
								.concat(i.d, ',')
								.concat(i.e, ',')
								.concat(i.f, ')');
							X(ge, 'webkitTransform', d),
								X(ge, 'mozTransform', d),
								X(ge, 'msTransform', d),
								X(ge, 'transform', d),
								(Ce = c),
								(De = u),
								(Le = r);
						}
						e.cancelable && e.preventDefault();
					}
				},
				_appendGhost: function () {
					if (!ge) {
						var e = this.options.fallbackOnBody
								? document.body
								: me,
							t = W(pe, !0, Ye, !0, e),
							n = this.options;
						if (Ye) {
							for (
								qe = e;
								'static' === X(qe, 'position') &&
								'none' === X(qe, 'transform') &&
								qe !== document;

							)
								qe = qe.parentNode;
							qe !== document.body &&
							qe !== document.documentElement
								? (qe === document && (qe = Y()),
									(t.top += qe.scrollTop),
									(t.left += qe.scrollLeft))
								: (qe = Y()),
								(Be = K(qe));
						}
						B((ge = pe.cloneNode(!0)), n.ghostClass, !1),
							B(ge, n.fallbackClass, !0),
							B(ge, n.dragClass, !0),
							X(ge, 'transition', ''),
							X(ge, 'transform', ''),
							X(ge, 'box-sizing', 'border-box'),
							X(ge, 'margin', 0),
							X(ge, 'top', t.top),
							X(ge, 'left', t.left),
							X(ge, 'width', t.width),
							X(ge, 'height', t.height),
							X(ge, 'opacity', '0.8'),
							X(ge, 'position', Ye ? 'absolute' : 'fixed'),
							X(ge, 'zIndex', '100000'),
							X(ge, 'pointerEvents', 'none'),
							(ot.ghost = ge),
							e.appendChild(ge),
							X(
								ge,
								'transform-origin',
								(Ae / parseInt(ge.style.width)) * 100 +
									'% ' +
									(Ie / parseInt(ge.style.height)) * 100 +
									'%'
							);
					}
				},
				_onDragStart: function (e, t) {
					var n = this,
						o = e.dataTransfer,
						r = n.options;
					de('dragStart', this, { evt: e }),
						ot.eventCanceled
							? this._onDrop()
							: (de('setupClone', this),
								ot.eventCanceled ||
									((ye = re(pe)).removeAttribute('id'),
									(ye.draggable = !1),
									(ye.style['will-change'] = ''),
									this._hideClone(),
									B(ye, this.options.chosenClass, !1),
									(ot.clone = ye)),
								(n.cloneId = lt(function () {
									de('clone', n),
										ot.eventCanceled ||
											(n.options.removeCloneOnHide ||
												me.insertBefore(ye, pe),
											n._hideClone(),
											he({ sortable: n, name: 'clone' }));
								})),
								!t && B(pe, r.dragClass, !0),
								t
									? ((Re = !0),
										(n._loopId = setInterval(
											n._emulateDragOver,
											50
										)))
									: (q(document, 'mouseup', n._onDrop),
										q(document, 'touchend', n._onDrop),
										q(document, 'touchcancel', n._onDrop),
										o &&
											((o.effectAllowed = 'move'),
											r.setData &&
												r.setData.call(n, o, pe)),
										N(document, 'drop', n),
										X(pe, 'transform', 'translateZ(0)')),
								(Qe = !0),
								(n._dragStartId = lt(
									n._dragStarted.bind(n, t, e)
								)),
								N(document, 'selectstart', n),
								(Oe = !0),
								window.getSelection().removeAllRanges(),
								I && X(document.body, 'user-select', 'none'));
				},
				_onDragOver: function (e) {
					var t,
						n,
						o,
						r,
						i = this.el,
						a = e.target,
						s = this.options,
						l = s.group,
						c = ot.active,
						u = Ee === l,
						d = s.sort,
						h = Te || c,
						p = this,
						f = !1;
					if (!Xe) {
						if (
							(void 0 !== e.preventDefault &&
								e.cancelable &&
								e.preventDefault(),
							(a = F(a, s.draggable, i, !0)),
							D('dragOver'),
							ot.eventCanceled)
						)
							return f;
						if (
							pe.contains(e.target) ||
							(a.animated && a.animatingX && a.animatingY) ||
							p._ignoreWhileAnimating === a
						)
							return I(!1);
						if (
							((Re = !1),
							c &&
								!s.disabled &&
								(u
									? d || (o = fe !== me)
									: Te === this ||
										((this.lastPutMode = Ee.checkPull(
											this,
											c,
											pe,
											e
										)) &&
											l.checkPut(this, c, pe, e))))
						) {
							if (
								((r = 'vertical' === this._getDirection(e, a)),
								(t = W(pe)),
								D('dragOverValid'),
								ot.eventCanceled)
							)
								return f;
							if (o)
								return (
									(fe = me),
									A(),
									this._hideClone(),
									D('revert'),
									ot.eventCanceled ||
										(ve
											? me.insertBefore(pe, ve)
											: me.appendChild(pe)),
									I(!0)
								);
							var g = V(i, s.draggable);
							if (
								!g ||
								((function (e, t, n) {
									var o = W(V(n.el, n.options.draggable)),
										r = ie(n.el, n.options, ge);
									return t
										? e.clientX > r.right + 10 ||
												(e.clientY > o.bottom &&
													e.clientX > o.left)
										: e.clientY > r.bottom + 10 ||
												(e.clientX > o.right &&
													e.clientY > o.top);
								})(e, r, this) &&
									!g.animated)
							) {
								if (g === pe) return I(!1);
								if (
									(g && i === e.target && (a = g),
									a && (n = W(a)),
									!1 !== rt(me, i, pe, t, a, n, e, !!a))
								)
									return (
										A(),
										g && g.nextSibling
											? i.insertBefore(pe, g.nextSibling)
											: i.appendChild(pe),
										(fe = i),
										O(),
										I(!0)
									);
							} else if (
								g &&
								(function (e, t, n) {
									var o = W(Z(n.el, 0, n.options, !0)),
										r = ie(n.el, n.options, ge);
									return t
										? e.clientX < r.left - 10 ||
												(e.clientY < o.top &&
													e.clientX < o.right)
										: e.clientY < r.top - 10 ||
												(e.clientY < o.bottom &&
													e.clientX < o.left);
								})(e, r, this)
							) {
								var m = Z(i, 0, s, !0);
								if (m === pe) return I(!1);
								if (
									((n = W((a = m))),
									!1 !== rt(me, i, pe, t, a, n, e, !1))
								)
									return (
										A(),
										i.insertBefore(pe, m),
										(fe = i),
										O(),
										I(!0)
									);
							} else if (a.parentNode === i) {
								n = W(a);
								var v,
									b,
									y,
									w = pe.parentNode !== i,
									_ = !(function (e, t, n) {
										var o = n ? e.left : e.top,
											r = n ? e.right : e.bottom,
											i = n ? e.width : e.height,
											a = n ? t.left : t.top,
											s = n ? t.right : t.bottom,
											l = n ? t.width : t.height;
										return (
											o === a ||
											r === s ||
											o + i / 2 === a + l / 2
										);
									})(
										(pe.animated && pe.toRect) || t,
										(a.animated && a.toRect) || n,
										r
									),
									k = r ? 'top' : 'left',
									x =
										G(a, 'top', 'top') ||
										G(pe, 'top', 'top'),
									E = x ? x.scrollTop : void 0;
								if (
									(Pe !== a &&
										((b = n[k]),
										(He = !1),
										($e = (!_ && s.invertSwap) || w)),
									(v = (function (e, t, n, o, r, i, a, s) {
										var l = o ? e.clientY : e.clientX,
											c = o ? n.height : n.width,
											u = o ? n.top : n.left,
											d = o ? n.bottom : n.right,
											h = !1;
										if (!a)
											if (s && Ne < c * r) {
												if (
													(!He &&
														(1 === Me
															? l >
																u + (c * i) / 2
															: l <
																d -
																	(c * i) /
																		2) &&
														(He = !0),
													He)
												)
													h = !0;
												else if (
													1 === Me
														? l < u + Ne
														: l > d - Ne
												)
													return -Me;
											} else if (
												l > u + (c * (1 - r)) / 2 &&
												l < d - (c * (1 - r)) / 2
											)
												return (function (e) {
													return J(pe) < J(e)
														? 1
														: -1;
												})(t);
										return (h = h || a) &&
											(l < u + (c * i) / 2 ||
												l > d - (c * i) / 2)
											? l > u + c / 2
												? 1
												: -1
											: 0;
									})(
										e,
										a,
										n,
										r,
										_ ? 1 : s.swapThreshold,
										null == s.invertedSwapThreshold
											? s.swapThreshold
											: s.invertedSwapThreshold,
										$e,
										Pe === a
									)),
									0 !== v)
								) {
									var T = J(pe);
									do {
										(T -= v), (y = fe.children[T]);
									} while (
										y &&
										('none' === X(y, 'display') || y === ge)
									);
								}
								if (0 === v || y === a) return I(!1);
								(Pe = a), (Me = v);
								var j = a.nextElementSibling,
									L = !1,
									C = rt(
										me,
										i,
										pe,
										t,
										a,
										n,
										e,
										(L = 1 === v)
									);
								if (!1 !== C)
									return (
										(1 !== C && -1 !== C) || (L = 1 === C),
										(Xe = !0),
										setTimeout(at, 30),
										A(),
										L && !j
											? i.appendChild(pe)
											: a.parentNode.insertBefore(
													pe,
													L ? j : a
												),
										x && oe(x, 0, E - x.scrollTop),
										(fe = pe.parentNode),
										void 0 === b ||
											$e ||
											(Ne = Math.abs(b - W(a)[k])),
										O(),
										I(!0)
									);
							}
							if (i.contains(pe)) return I(!1);
						}
						return !1;
					}
					function D(s, l) {
						de(
							s,
							p,
							S(
								{
									evt: e,
									isOwner: u,
									axis: r ? 'vertical' : 'horizontal',
									revert: o,
									dragRect: t,
									targetRect: n,
									canSort: d,
									fromSortable: h,
									target: a,
									completed: I,
									onMove: function (n, o) {
										return rt(me, i, pe, t, n, W(n), e, o);
									},
									changed: O,
								},
								l
							)
						);
					}
					function A() {
						D('dragOverAnimationCapture'),
							p.captureAnimationState(),
							p !== h && h.captureAnimationState();
					}
					function I(t) {
						return (
							D('dragOverCompleted', { insertion: t }),
							t &&
								(u ? c._hideClone() : c._showClone(p),
								p !== h &&
									(B(
										pe,
										Te
											? Te.options.ghostClass
											: c.options.ghostClass,
										!1
									),
									B(pe, s.ghostClass, !0)),
								Te !== p && p !== ot.active
									? (Te = p)
									: p === ot.active && Te && (Te = null),
								h === p && (p._ignoreWhileAnimating = a),
								p.animateAll(function () {
									D('dragOverAnimationComplete'),
										(p._ignoreWhileAnimating = null);
								}),
								p !== h &&
									(h.animateAll(),
									(h._ignoreWhileAnimating = null))),
							((a === pe && !pe.animated) ||
								(a === i && !a.animated)) &&
								(Pe = null),
							s.dragoverBubble ||
								e.rootEl ||
								a === document ||
								(pe.parentNode[ae]._isOutsideThisEl(e.target),
								!t && tt(e)),
							!s.dragoverBubble &&
								e.stopPropagation &&
								e.stopPropagation(),
							(f = !0)
						);
					}
					function O() {
						(ke = J(pe)),
							(Se = J(pe, s.draggable)),
							he({
								sortable: p,
								name: 'change',
								toEl: i,
								newIndex: ke,
								newDraggableIndex: Se,
								originalEvent: e,
							});
					}
				},
				_ignoreWhileAnimating: null,
				_offMoveEvents: function () {
					q(document, 'mousemove', this._onTouchMove),
						q(document, 'touchmove', this._onTouchMove),
						q(document, 'pointermove', this._onTouchMove),
						q(document, 'dragover', tt),
						q(document, 'mousemove', tt),
						q(document, 'touchmove', tt);
				},
				_offUpEvents: function () {
					var e = this.el.ownerDocument;
					q(e, 'mouseup', this._onDrop),
						q(e, 'touchend', this._onDrop),
						q(e, 'pointerup', this._onDrop),
						q(e, 'pointercancel', this._onDrop),
						q(e, 'touchcancel', this._onDrop),
						q(document, 'selectstart', this);
				},
				_onDrop: function (e) {
					var t = this.el,
						n = this.options;
					(ke = J(pe)),
						(Se = J(pe, n.draggable)),
						de('drop', this, { evt: e }),
						(fe = pe && pe.parentNode),
						(ke = J(pe)),
						(Se = J(pe, n.draggable)),
						ot.eventCanceled ||
							((Qe = !1),
							($e = !1),
							(He = !1),
							clearInterval(this._loopId),
							clearTimeout(this._dragStartTimer),
							ct(this.cloneId),
							ct(this._dragStartId),
							this.nativeDraggable &&
								(q(document, 'drop', this),
								q(t, 'dragstart', this._onDragStart)),
							this._offMoveEvents(),
							this._offUpEvents(),
							I && X(document.body, 'user-select', ''),
							X(pe, 'transform', ''),
							e &&
								(Oe &&
									(e.cancelable && e.preventDefault(),
									!n.dropBubble && e.stopPropagation()),
								ge &&
									ge.parentNode &&
									ge.parentNode.removeChild(ge),
								(me === fe ||
									(Te && 'clone' !== Te.lastPutMode)) &&
									ye &&
									ye.parentNode &&
									ye.parentNode.removeChild(ye),
								pe &&
									(this.nativeDraggable &&
										q(pe, 'dragend', this),
									it(pe),
									(pe.style['will-change'] = ''),
									Oe &&
										!Qe &&
										B(
											pe,
											Te
												? Te.options.ghostClass
												: this.options.ghostClass,
											!1
										),
									B(pe, this.options.chosenClass, !1),
									he({
										sortable: this,
										name: 'unchoose',
										toEl: fe,
										newIndex: null,
										newDraggableIndex: null,
										originalEvent: e,
									}),
									me !== fe
										? (ke >= 0 &&
												(he({
													rootEl: fe,
													name: 'add',
													toEl: fe,
													fromEl: me,
													originalEvent: e,
												}),
												he({
													sortable: this,
													name: 'remove',
													toEl: fe,
													originalEvent: e,
												}),
												he({
													rootEl: fe,
													name: 'sort',
													toEl: fe,
													fromEl: me,
													originalEvent: e,
												}),
												he({
													sortable: this,
													name: 'sort',
													toEl: fe,
													originalEvent: e,
												})),
											Te && Te.save())
										: ke !== _e &&
											ke >= 0 &&
											(he({
												sortable: this,
												name: 'update',
												toEl: fe,
												originalEvent: e,
											}),
											he({
												sortable: this,
												name: 'sort',
												toEl: fe,
												originalEvent: e,
											})),
									ot.active &&
										((null != ke && -1 !== ke) ||
											((ke = _e), (Se = xe)),
										he({
											sortable: this,
											name: 'end',
											toEl: fe,
											originalEvent: e,
										}),
										this.save())))),
						this._nulling();
				},
				_nulling: function () {
					de('nulling', this),
						(me =
							pe =
							fe =
							ge =
							ve =
							ye =
							be =
							we =
							je =
							Le =
							Oe =
							ke =
							Se =
							_e =
							xe =
							Pe =
							Me =
							Te =
							Ee =
							ot.dragged =
							ot.ghost =
							ot.clone =
							ot.active =
								null),
						Ue.forEach(function (e) {
							e.checked = !0;
						}),
						(Ue.length = Ce = De = 0);
				},
				handleEvent: function (e) {
					switch (e.type) {
						case 'drop':
						case 'dragend':
							this._onDrop(e);
							break;
						case 'dragenter':
						case 'dragover':
							pe &&
								(this._onDragOver(e),
								(function (e) {
									e.dataTransfer &&
										(e.dataTransfer.dropEffect = 'move'),
										e.cancelable && e.preventDefault();
								})(e));
							break;
						case 'selectstart':
							e.preventDefault();
					}
				},
				toArray: function () {
					for (
						var e,
							t = [],
							n = this.el.children,
							o = 0,
							r = n.length,
							i = this.options;
						o < r;
						o++
					)
						F((e = n[o]), i.draggable, this.el, !1) &&
							t.push(e.getAttribute(i.dataIdAttr) || st(e));
					return t;
				},
				sort: function (e, t) {
					var n = {},
						o = this.el;
					this.toArray().forEach(function (e, t) {
						var r = o.children[t];
						F(r, this.options.draggable, o, !1) && (n[e] = r);
					}, this),
						t && this.captureAnimationState(),
						e.forEach(function (e) {
							n[e] && (o.removeChild(n[e]), o.appendChild(n[e]));
						}),
						t && this.animateAll();
				},
				save: function () {
					var e = this.options.store;
					e && e.set && e.set(this);
				},
				closest: function (e, t) {
					return F(e, t || this.options.draggable, this.el, !1);
				},
				option: function (e, t) {
					var n = this.options;
					if (void 0 === t) return n[e];
					var o = ce.modifyOption(this, e, t);
					(n[e] = void 0 !== o ? o : t), 'group' === e && Je(n);
				},
				destroy: function () {
					de('destroy', this);
					var e = this.el;
					(e[ae] = null),
						q(e, 'mousedown', this._onTapStart),
						q(e, 'touchstart', this._onTapStart),
						q(e, 'pointerdown', this._onTapStart),
						this.nativeDraggable &&
							(q(e, 'dragover', this), q(e, 'dragenter', this)),
						Array.prototype.forEach.call(
							e.querySelectorAll('[draggable]'),
							function (e) {
								e.removeAttribute('draggable');
							}
						),
						this._onDrop(),
						this._disableDelayedDragEvents(),
						Fe.splice(Fe.indexOf(this.el), 1),
						(this.el = e = null);
				},
				_hideClone: function () {
					if (!we) {
						if ((de('hideClone', this), ot.eventCanceled)) return;
						X(ye, 'display', 'none'),
							this.options.removeCloneOnHide &&
								ye.parentNode &&
								ye.parentNode.removeChild(ye),
							(we = !0);
					}
				},
				_showClone: function (e) {
					if ('clone' === e.lastPutMode) {
						if (we) {
							if ((de('showClone', this), ot.eventCanceled))
								return;
							pe.parentNode != me ||
							this.options.group.revertClone
								? ve
									? me.insertBefore(ye, ve)
									: me.appendChild(ye)
								: me.insertBefore(ye, pe),
								this.options.group.revertClone &&
									this.animate(pe, ye),
								X(ye, 'display', ''),
								(we = !1);
						}
					} else this._hideClone();
				},
			}),
				ze &&
					N(document, 'touchmove', function (e) {
						(ot.active || Qe) && e.cancelable && e.preventDefault();
					}),
				(ot.utils = {
					on: N,
					off: q,
					css: X,
					find: z,
					is: function (e, t) {
						return !!F(e, t, e, !1);
					},
					extend: function (e, t) {
						if (e && t)
							for (var n in t)
								t.hasOwnProperty(n) && (e[n] = t[n]);
						return e;
					},
					throttle: ne,
					closest: F,
					toggleClass: B,
					clone: re,
					index: J,
					nextTick: lt,
					cancelNextTick: ct,
					detectDirection: Ve,
					getChild: Z,
					expando: ae,
				}),
				(ot.get = function (e) {
					return e[ae];
				}),
				(ot.mount = function () {
					for (
						var e = arguments.length, t = new Array(e), n = 0;
						n < e;
						n++
					)
						t[n] = arguments[n];
					t[0].constructor === Array && (t = t[0]),
						t.forEach(function (e) {
							if (!e.prototype || !e.prototype.constructor)
								throw 'Sortable: Mounted plugin must be a constructor function, not '.concat(
									{}.toString.call(e)
								);
							e.utils && (ot.utils = S(S({}, ot.utils), e.utils)),
								ce.mount(e);
						});
				}),
				(ot.create = function (e, t) {
					return new ot(e, t);
				}),
				(ot.version = '1.15.6');
			var ut,
				dt,
				ht,
				pt,
				ft,
				gt,
				mt = [],
				vt = !1;
			function bt() {
				mt.forEach(function (e) {
					clearInterval(e.pid);
				}),
					(mt = []);
			}
			function yt() {
				clearInterval(gt);
			}
			var wt = ne(function (e, t, n, o) {
					if (t.scroll) {
						var r,
							i = (e.touches ? e.touches[0] : e).clientX,
							a = (e.touches ? e.touches[0] : e).clientY,
							s = t.scrollSensitivity,
							l = t.scrollSpeed,
							c = Y(),
							u = !1;
						dt !== n &&
							((dt = n),
							bt(),
							(ut = t.scroll),
							(r = t.scrollFn),
							!0 === ut && (ut = ee(n, !0)));
						var d = 0,
							h = ut;
						do {
							var p = h,
								f = W(p),
								g = f.top,
								m = f.bottom,
								v = f.left,
								b = f.right,
								y = f.width,
								w = f.height,
								_ = void 0,
								k = void 0,
								x = p.scrollWidth,
								S = p.scrollHeight,
								E = X(p),
								T = p.scrollLeft,
								j = p.scrollTop;
							p === c
								? ((_ =
										y < x &&
										('auto' === E.overflowX ||
											'scroll' === E.overflowX ||
											'visible' === E.overflowX)),
									(k =
										w < S &&
										('auto' === E.overflowY ||
											'scroll' === E.overflowY ||
											'visible' === E.overflowY)))
								: ((_ =
										y < x &&
										('auto' === E.overflowX ||
											'scroll' === E.overflowX)),
									(k =
										w < S &&
										('auto' === E.overflowY ||
											'scroll' === E.overflowY)));
							var L =
									_ &&
									(Math.abs(b - i) <= s && T + y < x) -
										(Math.abs(v - i) <= s && !!T),
								C =
									k &&
									(Math.abs(m - a) <= s && j + w < S) -
										(Math.abs(g - a) <= s && !!j);
							if (!mt[d])
								for (var D = 0; D <= d; D++)
									mt[D] || (mt[D] = {});
							(mt[d].vx == L &&
								mt[d].vy == C &&
								mt[d].el === p) ||
								((mt[d].el = p),
								(mt[d].vx = L),
								(mt[d].vy = C),
								clearInterval(mt[d].pid),
								(0 == L && 0 == C) ||
									((u = !0),
									(mt[d].pid = setInterval(
										function () {
											o &&
												0 === this.layer &&
												ot.active._onTouchMove(ft);
											var t = mt[this.layer].vy
													? mt[this.layer].vy * l
													: 0,
												n = mt[this.layer].vx
													? mt[this.layer].vx * l
													: 0;
											('function' == typeof r &&
												'continue' !==
													r.call(
														ot.dragged.parentNode[
															ae
														],
														n,
														t,
														e,
														ft,
														mt[this.layer].el
													)) ||
												oe(mt[this.layer].el, n, t);
										}.bind({ layer: d }),
										24
									)))),
								d++;
						} while (t.bubbleScroll && h !== c && (h = ee(h, !1)));
						vt = u;
					}
				}, 30),
				_t = function (e) {
					var t = e.originalEvent,
						n = e.putSortable,
						o = e.dragEl,
						r = e.activeSortable,
						i = e.dispatchSortableEvent,
						a = e.hideGhostForTarget,
						s = e.unhideGhostForTarget;
					if (t) {
						var l = n || r;
						a();
						var c =
								t.changedTouches && t.changedTouches.length
									? t.changedTouches[0]
									: t,
							u = document.elementFromPoint(c.clientX, c.clientY);
						s(),
							l &&
								!l.el.contains(u) &&
								(i('spill'),
								this.onSpill({ dragEl: o, putSortable: n }));
					}
				};
			function kt() {}
			function xt() {}
			(kt.prototype = {
				startIndex: null,
				dragStart: function (e) {
					var t = e.oldDraggableIndex;
					this.startIndex = t;
				},
				onSpill: function (e) {
					var t = e.dragEl,
						n = e.putSortable;
					this.sortable.captureAnimationState(),
						n && n.captureAnimationState();
					var o = Z(this.sortable.el, this.startIndex, this.options);
					o
						? this.sortable.el.insertBefore(t, o)
						: this.sortable.el.appendChild(t),
						this.sortable.animateAll(),
						n && n.animateAll();
				},
				drop: _t,
			}),
				j(kt, { pluginName: 'revertOnSpill' }),
				(xt.prototype = {
					onSpill: function (e) {
						var t = e.dragEl,
							n = e.putSortable || this.sortable;
						n.captureAnimationState(),
							t.parentNode && t.parentNode.removeChild(t),
							n.animateAll();
					},
					drop: _t,
				}),
				j(xt, { pluginName: 'removeOnSpill' }),
				ot.mount(
					new (function () {
						function e() {
							for (var e in ((this.defaults = {
								scroll: !0,
								forceAutoScrollFallback: !1,
								scrollSensitivity: 30,
								scrollSpeed: 10,
								bubbleScroll: !0,
							}),
							this))
								'_' === e.charAt(0) &&
									'function' == typeof this[e] &&
									(this[e] = this[e].bind(this));
						}
						return (
							(e.prototype = {
								dragStarted: function (e) {
									var t = e.originalEvent;
									this.sortable.nativeDraggable
										? N(
												document,
												'dragover',
												this._handleAutoScroll
											)
										: this.options.supportPointer
											? N(
													document,
													'pointermove',
													this
														._handleFallbackAutoScroll
												)
											: t.touches
												? N(
														document,
														'touchmove',
														this
															._handleFallbackAutoScroll
													)
												: N(
														document,
														'mousemove',
														this
															._handleFallbackAutoScroll
													);
								},
								dragOverCompleted: function (e) {
									var t = e.originalEvent;
									this.options.dragOverBubble ||
										t.rootEl ||
										this._handleAutoScroll(t);
								},
								drop: function () {
									this.sortable.nativeDraggable
										? q(
												document,
												'dragover',
												this._handleAutoScroll
											)
										: (q(
												document,
												'pointermove',
												this._handleFallbackAutoScroll
											),
											q(
												document,
												'touchmove',
												this._handleFallbackAutoScroll
											),
											q(
												document,
												'mousemove',
												this._handleFallbackAutoScroll
											)),
										yt(),
										bt(),
										clearTimeout(H),
										(H = void 0);
								},
								nulling: function () {
									(ft = dt = ut = vt = gt = ht = pt = null),
										(mt.length = 0);
								},
								_handleFallbackAutoScroll: function (e) {
									this._handleAutoScroll(e, !0);
								},
								_handleAutoScroll: function (e, t) {
									var n = this,
										o = (e.touches ? e.touches[0] : e)
											.clientX,
										r = (e.touches ? e.touches[0] : e)
											.clientY,
										i = document.elementFromPoint(o, r);
									if (
										((ft = e),
										t ||
											this.options
												.forceAutoScrollFallback ||
											D ||
											C ||
											I)
									) {
										wt(e, this.options, i, t);
										var a = ee(i, !0);
										!vt ||
											(gt && o === ht && r === pt) ||
											(gt && yt(),
											(gt = setInterval(function () {
												var i = ee(
													document.elementFromPoint(
														o,
														r
													),
													!0
												);
												i !== a && ((a = i), bt()),
													wt(e, n.options, i, t);
											}, 10)),
											(ht = o),
											(pt = r));
									} else {
										if (
											!this.options.bubbleScroll ||
											ee(i, !0) === Y()
										)
											return void bt();
										wt(e, this.options, ee(i, !1), !1);
									}
								},
							}),
							j(e, {
								pluginName: 'scroll',
								initializeByDefault: !0,
							})
						);
					})()
				),
				ot.mount(xt, kt);
			const St = ot,
				Et = r('opehuone-variables'),
				Tt = () => ({
					editFavsButton: document.querySelector('.edit-favs-button'),
					userFavsBox: document.querySelector('.user-favs-box'),
					userFavsContent:
						document.querySelector('.user-favs-content'),
					userFavList: document.querySelector('.user-favs-list'),
				}),
				jt = (e) => {
					if (!e) return;
					const { userFavsBox: t, userFavsContent: n } = Tt(),
						o = t?.classList.contains(
							'user-favs-box__modification-ongoing'
						);
					if ((At(), !t || !n)) return;
					if (((n.innerHTML = e), !o)) return;
					const { editFavsButton: r, userFavList: i } = Tt();
					if (!r || !i)
						return void t.classList.remove(
							'user-favs-box__modification-ongoing'
						);
					const a = r.querySelector('span');
					a && (a.textContent = 'Poistu muokkaustilasta'), Dt();
				},
				Lt = (e, t) => {
					document
						.querySelectorAll(
							`.b-post__pinner[data-post-id="${e}"], .pin-btn[data-post-id="${e}"]`
						)
						.forEach((e) => {
							((e, t) => {
								e.classList.contains('b-post__pinner')
									? ((e.innerHTML = t
											? '<svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">\n  <circle cx="21" cy="21" r="21" fill="white" fill-opacity="0.85"></circle>\n  <path d="M28 31V11H14V31L21 26.5L28 31Z" fill="#008741" stroke="#008741" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>\n</svg>'
											: '<svg width="42" height="46" viewBox="0 0 42 46" fill="none" xmlns="http://www.w3.org/2000/svg">\n  <circle cx="21" cy="21.3828" r="21" fill="white" fill-opacity="0.8"></circle>\n  <path d="M28 31.3828V11.3828H14V31.3828L21 26.8828L28 31.3828Z" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>\n</svg>'),
										e.setAttribute(
											'aria-label',
											t
												? 'Poista sivu kirjanmerkeistä'
												: 'Lisää sivu kirjanmerkkeihin'
										))
									: e.classList.contains('pin-btn') &&
										(e.classList.toggle('pinned', t),
										e.setAttribute('aria-pressed', t)),
									e.setAttribute(
										'data-action',
										t ? 'favs_remove' : 'favs_add'
									);
							})(e, t);
						});
				};
			let Ct = null;
			const Dt = () => {
					const { userFavList: e } = Tt();
					e &&
						!Ct &&
						(Ct = new St(e, {
							animation: 150,
							handle: '.user-favs-list__item',
							onStart: () => {
								e.classList.add('user-favs-list--dragging');
							},
							onEnd: (t) => {
								e.classList.remove('user-favs-list--dragging'),
									t.oldIndex !== t.newIndex &&
										(() => {
											const { userFavList: e } = Tt();
											if (!e) return;
											const t = Array.from(
												e.children
											).map((e) => e.dataset.id);
											fetch(Et.ajaxUrl, {
												method: 'POST',
												headers: {
													'Content-Type':
														'application/x-www-form-urlencoded',
												},
												body: new URLSearchParams({
													action: 'favs_update_order',
													userId: Et.userId,
													newOrder: JSON.stringify(t),
													nonce: Et.opehuoneNonce,
												}),
											})
												.then((e) => {
													if (!e.ok)
														throw new Error(
															`HTTP error! Status: ${e.status}`
														);
													return e.json();
												})
												.catch((e) =>
													console.error(
														'AJAX Error:',
														e
													)
												);
										})();
							},
						}));
				},
				At = () => {
					if (!Ct) return;
					const { userFavList: e } = Tt();
					Ct.destroy(),
						(Ct = null),
						e?.classList.remove('user-favs-list--dragging');
				},
				It = (e) => {
					const t =
						'true' === e.getAttribute('aria-expanded')
							? 'false'
							: 'true';
					e.setAttribute('aria-expanded', t);
				},
				Ot = () => {
					document
						.querySelectorAll(
							'#sidebar-nav .sidemenu-current-page-ancestor, #sidebar-nav .sidemenu-current-page'
						)
						.forEach((e) => {
							e.classList.add('sidemenu-page-item--opened');
							const t = e.querySelector(
								'button[data-page-nav-toggle="sub-menu"]'
							);
							t && It(t);
						}),
						document
							.querySelectorAll('.sidemenu-toggle')
							.forEach((e) => {
								e.addEventListener('click', (e) => {
									e.preventDefault();
									const t = e.currentTarget,
										n = t.closest('li.sidemenu-page-item');
									n &&
										n.classList.toggle(
											'sidemenu-page-item--opened'
										),
										It(t);
								});
							});
				},
				Pt = r('opehuone-variables'),
				Mt = (e, t) => {
					if (
						e &&
						(e.addEventListener('change', (t) => {
							Nt(e, t.target);
						}),
						t)
					) {
						const t = e.querySelector(
							'.front-page-posts-filter__checkbox-input:checked'
						);
						t && Nt(e, t);
					}
				},
				Nt = (e, t) => {
					const n = e.getAttribute('data-target');
					if (
						!t.classList.contains(
							'front-page-posts-filter__checkbox-input'
						)
					)
						return;
					const o = Array.from(
							e.querySelectorAll(
								'.front-page-posts-filter__checkbox-input:checked'
							)
						).map((e) => e.value),
						r =
							document.querySelector('article.content')?.dataset
								.currentPageId;
					if (0 === o.length)
						return (
							console.log(
								'Ei valintoja, palautetaan alkuperäinen valikko'
							),
							void fetch(window.location.href)
								.then((e) => e.text())
								.then((e) => {
									const t = new DOMParser()
											.parseFromString(e, 'text/html')
											.querySelector('aside'),
										n = document.querySelector('aside');
									t &&
										n &&
										((n.innerHTML = t.innerHTML), Ot());
								})
								.catch((e) =>
									console.error(
										'Virhe alkuperäisen valikon palautuksessa:',
										e
									)
								)
						);
					fetch(Pt.ajaxUrl, {
						method: 'POST',
						headers: {
							'Content-Type': 'application/x-www-form-urlencoded',
						},
						body: new URLSearchParams({
							action: `update_front_page_${n}`,
							cornerLabels: o,
							userId: Pt.userId,
							currentPageId: r,
						}),
					})
						.then((e) => {
							if (!e.ok)
								throw new Error(
									`HTTP error! Status: ${e.status}`
								);
							return e.json();
						})
						.then((e) => {
							const t =
									'posts' === n
										? '.b-posts-row'
										: 'training' === n
											? '.b-training-row'
											: 'aside',
								o = document.querySelector(t);
							o &&
								((o.innerHTML = e.data.output),
								'pages' === n && Ot());
						})
						.catch((e) => console.error('AJAX Error:', e));
				};
			document.addEventListener('DOMContentLoaded', () => {
				if (!document.querySelector('#front-page-filter-pages')) return;
				const e = document.querySelectorAll(
					'input[name="cornerlabels[]"]'
				);
				e.forEach((t) => {
					t.addEventListener('change', () => {
						const t = new URLSearchParams(window.location.search),
							n = Array.from(e)
								.filter((e) => e.checked)
								.map((e) => e.value);
						n.length > 0
							? t.set('cornerlabels', n.join(','))
							: t.delete('cornerlabels');
						const o = window.location.pathname + '?' + t.toString();
						window.history.replaceState({}, '', o);
					});
				});
			});
			const qt = document.querySelector('.profile-opener'),
				Qt = document.querySelector('.profile-opener-dropdown'),
				Rt = () => {
					jQuery('.services-column__link').on('click', (e) => {
						const t = jQuery(e.currentTarget).attr('data-post-id');
						t &&
							jQuery.ajax({
								url: opehuone_js.ajax_url,
								type: 'POST',
								data: {
									action: 'update_service_open_count',
									postId: t,
									metaKey: '_service_clicks',
								},
								success: function () {},
							});
					});
				},
				Ft = () => {
					jQuery('.all-services-toggler').on('click', (e) => {
						e.preventDefault();
						const t = jQuery(e.currentTarget),
							n = jQuery('.services-row--inactive');
						t.toggleClass('all-services-toggler--open'),
							t.attr('aria-expanded', (e, t) =>
								'true' === t ? 'false' : 'true'
							),
							n.slideToggle(800);
					});
				},
				Ht = () => {
					jQuery(document).on(
						'click',
						'.services-item-dropdown__link--add',
						(e) => {
							e.preventDefault();
							const t = jQuery(e.currentTarget);
							t.addClass('disabled');
							const n = t.attr('data-item-id'),
								o = jQuery('.services-row--active'),
								r = t.closest('.services-column');
							jQuery.ajax({
								url: opehuone_js.ajax_url,
								type: 'POST',
								data: {
									action: 'add_service_to_favorites',
									service_id: n,
									user_id: opehuone_js.user_id,
								},
								success: function (e) {
									r.fadeOut(), o.html(e), Xt();
								},
							});
						}
					);
				},
				$t = () => {
					const e = jQuery('.services-row--inactive');
					e.hide(),
						jQuery(document).on(
							'click',
							'.services-item-dropdown__link--remove',
							(t) => {
								t.preventDefault();
								const n = jQuery(t.currentTarget);
								n.addClass('disabled');
								const o = n.attr('data-item-id'),
									r = n.closest('.services-column');
								jQuery.ajax({
									url: opehuone_js.ajax_url,
									type: 'POST',
									data: {
										action: 'remove_service_from_favorites',
										service_id: o,
										user_id: opehuone_js.user_id,
									},
									success: function (t) {
										r.fadeOut(), e.html(t);
									},
								}),
									Xt();
							}
						);
				},
				Bt = () => {
					jQuery(document).on(
						'click',
						'.services-column__toggler',
						(e) => {
							e.preventDefault();
							const t = jQuery(e.currentTarget);
							jQuery('.services-column__toggler').each(
								function () {
									const e = jQuery(this),
										n = e.next('.services-item-dropdown');
									if (e.is(t)) {
										const t = n.hasClass(
											'services-item-dropdown--open'
										);
										if (
											(n.toggleClass(
												'services-item-dropdown--open',
												!t
											),
											e.attr('aria-expanded', String(!t)),
											t)
										)
											n.css({ left: '', right: '' });
										else {
											n.css({ left: '', right: '' });
											const e =
												n[0].getBoundingClientRect();
											e.left < 0
												? n.css({
														left: '0',
														right: 'auto',
													})
												: e.right > window.innerWidth &&
													n.css({
														right: '0',
														left: 'auto',
													});
										}
									} else
										n.removeClass(
											'services-item-dropdown--open'
										),
											e.attr('aria-expanded', 'false'),
											n.css({ left: '', right: '' });
								}
							);
						}
					),
						jQuery(document).on('click', function (e) {
							jQuery(e.target).closest(
								'.services-column__toggler'
							).length ||
								jQuery(e.target).closest(
									'.services-item-dropdown'
								).length ||
								(jQuery('.services-item-dropdown').removeClass(
									'services-item-dropdown--open'
								),
								jQuery('.services-column__toggler').attr(
									'aria-expanded',
									'false'
								),
								jQuery('.services-item-dropdown').css({
									left: '',
									right: '',
								}));
						}),
						Xt();
				};
			function Xt() {
				const e = jQuery(
						'.services-row--active .services-column:visible'
					).length,
					t = jQuery(
						'.services-row--inactive .services-column__toggler'
					);
				e >= 10
					? t.each(function () {
							const e = jQuery(this),
								t = e.next('ul');
							1 === t.find('li').length
								? e
										.prop('disabled', !0)
										.attr('aria-hidden', 'true')
										.css('display', 'none')
								: t
										.find(
											'.services-item-dropdown__link--pin-own'
										)
										.closest('li')
										.hide();
						})
					: t.each(function () {
							const e = jQuery(this),
								t = e.next('ul').find('li');
							e
								.prop('disabled', !1)
								.removeAttr('aria-hidden')
								.css('display', ''),
								t.show();
						});
			}
			const Ut = document.getElementById('mindfullness-music'),
				zt = jQuery('body'),
				Yt = jQuery('.concentration-opener__list-item-button'),
				Wt = jQuery('.concentration'),
				Gt = jQuery('.start-concentration'),
				Zt = jQuery('.concentration__loading'),
				Vt = jQuery('.concentration__text-wrapper'),
				Jt = jQuery('.concentration__text'),
				Kt = jQuery('.stop-concentration'),
				en = jQuery('.concentration__text-close'),
				tn = jQuery('.mute-concentration'),
				nn = jQuery('.concentration-opener');
			let on;
			const rn = () => {
					Ut.muted = !1;
				},
				an = (e = !1) => {
					sn(),
						(Ut.src = ''),
						e
							? (Wt.fadeOut(3e3),
								setTimeout(() => {
									Wt.removeAttr('style'),
										Wt.removeClass('concentration--open'),
										Vt.html(''),
										Jt.removeClass(
											'concentration__text--open'
										);
								}, 3100))
							: (Vt.html(''),
								Jt.removeClass('concentration__text--open'),
								Wt.css('background-image', 'none'),
								Wt.removeClass('concentration--open')),
						zt.removeClass(
							'concentration-settings-opened mindfullness-ongoing'
						),
						tn.removeClass('concentration__action-button--active'),
						rn(),
						document.exitFullscreen
							? document.exitFullscreen()
							: document.mozCancelFullScreen
								? document.mozCancelFullScreen()
								: document.webkitExitFullscreen
									? document.webkitExitFullscreen()
									: document.msExitFullscreen &&
										document.msExitFullscreen(),
						clearTimeout(on);
				},
				sn = () => {
					Gt.attr('disabled', !0),
						Yt.each((e, t) => {
							const n = jQuery(t);
							n.attr('aria-pressed', 'false'),
								n.removeClass(
									'concentration-opener__list-item-button--selected'
								);
						});
				},
				ln = () => {
					(() => {
						const e = jQuery(
							'.actions-wrapper__list-item--concentration'
						);
						e.on('click', (t) => {
							t.preventDefault(),
								e.toggleClass('open'),
								nn.toggle();
						});
					})(),
						Yt.on('click', (e) => {
							e.preventDefault();
							const t = jQuery(e.currentTarget);
							var n;
							Gt.attr('disabled', !1),
								Yt.each((e, t) => {
									const n = jQuery(t);
									n.attr('aria-pressed', 'false'),
										n.removeClass(
											'concentration-opener__list-item-button--selected'
										);
								}),
								t.addClass(
									'concentration-opener__list-item-button--selected'
								),
								t.attr('aria-pressed', 'true'),
								(n = t.attr('data-track-url')),
								jQuery('#mindfullness-music > source').attr(
									'src',
									n
								);
						}),
						Gt.on('click', (e) => {
							e.preventDefault(),
								(() => {
									const e =
										document.querySelector(
											'#concentration'
										);
									e.requestFullscreen
										? e.requestFullscreen()
										: e.mozRequestFullScreen
											? e.mozRequestFullScreen()
											: e.webkitRequestFullscreen
												? e.webkitRequestFullscreen()
												: e.msRequestFullscreen &&
													e.msRequestFullscreen();
								})();
							const t = jQuery(
								'.concentration-opener__list-item-button[aria-pressed="true"]'
							).attr('data-post-id');
							Zt.show(),
								zt.toggleClass('concentration-settings-opened'),
								sn(),
								zt.toggleClass('concentration-settings-opened'),
								Wt.toggleClass('concentration--open'),
								jQuery.ajax({
									url: opehuone_js.ajax_url,
									type: 'POST',
									data: {
										action: 'load_concentration',
										postId: t,
									},
									success: function (e) {
										const t = JSON.parse(e);
										Zt.hide(),
											Vt.html(t.content),
											Jt.addClass(
												'concentration__text--open'
											),
											Wt.css(
												'background-image',
												'url(' + t.bg_url + ')'
											),
											(Ut.src = t.track_url),
											Ut.play(),
											zt.addClass('mindfullness-ongoing'),
											(on = setTimeout(
												() => {
													an(!0);
												},
												60 * t.duration * 1e3
											));
									},
								});
						}),
						Kt.on('click', (e) => {
							e.preventDefault(), an();
						}),
						en.on('click', (e) => {
							e.preventDefault(),
								Jt.removeClass('concentration__text--open');
						}),
						tn.on('click', (e) => {
							e.preventDefault(),
								jQuery(e.currentTarget).toggleClass(
									'concentration__action-button--active'
								),
								!1 === Ut.muted ? (Ut.muted = !0) : rn();
						});
				},
				cn = jQuery('.services-row--active'),
				un = jQuery('.services-row--inactive'),
				dn = jQuery('#service-name-input'),
				hn = jQuery('#service-url-input'),
				pn = document.querySelector('.add-new-service-toggler'),
				fn = document.querySelector('#add-new-service-modal'),
				gn = fn?.querySelector('.close'),
				mn = fn?.querySelector('.add-new-service-form__btn--cancel');
			pn?.addEventListener('click', () => {
				fn.classList.add('is-visible');
			}),
				gn &&
					mn &&
					[gn, mn].forEach((e) =>
						e.addEventListener('click', () => {
							fn.classList.remove('is-visible');
						})
					),
				fn?.addEventListener('click', (e) => {
					e.target === fn && fn.classList.remove('is-visible');
				});
			const vn = () => {
				(() => {
					const e = jQuery('#add-new-service-form'),
						t = jQuery('.add-new-service-form__notifications');
					e.submit(function (n) {
						n.preventDefault(), t.hide();
						const o = dn.val(),
							r = hn.val();
						if (!o || !r)
							return (
								t.show(),
								void t.text(opehuone_js.add_new_form_errors)
							);
						e.addClass('form-loading'),
							jQuery.ajax({
								url: opehuone_js.ajax_url,
								type: 'POST',
								data: {
									action: 'add_new_own_service',
									service_details: {
										serviceName: o,
										serviceUrl: r,
									},
									user_id: opehuone_js.user_id,
									nonce: opehuone_js.opehuone_nonce,
								},
								success: function (n) {
									t.show(),
										e.removeClass('form-loading'),
										t.text(opehuone_js.new_service_added),
										t.addClass('success'),
										un.html(n),
										dn.val(''),
										hn.val(''),
										Xt(),
										setTimeout(() => {
											t.fadeOut(),
												t.removeClass('success');
										}, 5e3);
								},
							});
					});
				})(),
					jQuery(document).on(
						'click',
						'.services-item-dropdown__link--remove-own',
						(e) => {
							e.preventDefault();
							const t = jQuery(e.currentTarget),
								n = t.attr('data-own-service-id'),
								o = t.attr('data-own-service-identifier'),
								r = t.closest('.services-column');
							jQuery.ajax({
								url: opehuone_js.ajax_url,
								type: 'POST',
								data: {
									action: 'remove_own_service',
									serviceId: n,
									serviceIdentifier: o,
									userId: opehuone_js.user_id,
									nonce: opehuone_js.opehuone_nonce,
								},
								success: function (e) {
									alert(e),
										r.fadeOut('fast', function () {
											Xt();
										});
								},
							});
						}
					),
					jQuery(document).on(
						'click',
						'.services-item-dropdown__link--pin-own',
						(e) => {
							e.preventDefault();
							const t = jQuery(e.currentTarget),
								n = t.attr('data-own-service-id'),
								o = t.attr('data-own-service-set-visible'),
								r = t.attr('data-own-service-identifier'),
								i = t.closest('.services-column');
							jQuery.ajax({
								url: opehuone_js.ajax_url,
								type: 'POST',
								data: {
									action: 'pin_own_service',
									serviceId: n,
									serviceIdentifier: r,
									setVisible: o,
									userId: opehuone_js.user_id,
									nonce: opehuone_js.opehuone_nonce,
								},
								success: function (e) {
									((e, t) => {
										1 === e ? cn.html(t) : un.html(t);
									})(parseInt(o), e),
										i.fadeOut('fast', function () {
											Xt();
										});
								},
							});
						}
					);
			};
			var bn = class {
					constructor(e) {
						(this.o = new Map()), (this.a = e);
					}
					on(e, t) {
						let n = this.o.get(e) || new Set();
						return (
							this.o.set(e, n),
							n.add(t),
							() => {
								this.off(e, t);
							}
						);
					}
					once(e, t) {
						let n = this.on(e, (e) => {
							n(), t(e, this.a);
						});
						return n;
					}
					off(e, t) {
						this.o.get(e)?.delete(t);
					}
					dispose() {
						this.o.clear();
					}
					emit(e, t) {
						let n = this.o.get(e);
						if (typeof window < 'u') {
							let n = new CustomEvent('findkituievent', {
								detail: {
									eventName: e,
									data: t,
									instance: this.a,
								},
							});
							window.dispatchEvent(n);
						}
						if (n) for (let e of n) e(t, this.a);
					}
				},
				yn = class e {
					constructor(t) {
						(this.r = new Set()),
							(this.u = !1),
							(this.create = (e) => {
								if (this.u) return () => {};
								let t = e();
								return (
									this.r.add(t),
									() => {
										this.r.has(t) &&
											(this.r.delete(t), t());
									}
								);
							}),
							(this.child = (t) => {
								let n = new e(() => {
									this.r.delete(n.dispose), t?.();
								});
								return (
									this.disposed
										? n.dispose()
										: this.create(() => n.dispose),
									n
								);
							}),
							(this.dispose = () => {
								this.u = !0;
								let e = Array.from(this.r);
								this.r.clear(),
									e.forEach((e) => e()),
									this.d?.();
							}),
							(this.d = t);
					}
					get disposed() {
						return this.u;
					}
					get size() {
						return this.r.size;
					}
				};
			function wn(e, t, n, o) {
				return (
					e.addEventListener(t, n, o),
					() => {
						e.removeEventListener(t, n);
					}
				);
			}
			var kn = globalThis.document,
				xn = (e) => {
					throw new Error(`[findkit] Not loaded. Cannot use ${e}`);
				},
				Sn = (...e) => {
					console.error('[findkit]', ...e);
				};
			function En(e) {
				let t = 'https://cdn.findkit.com/ui/v1.6.1';
				return e.endsWith('.js') ? `${t}/esm/${e}` : `${t}/${e}`;
			}
			function Tn(e, ...t) {
				let n = '';
				return (
					e.forEach((e, o) => {
						n += e + (t[o] || '');
					}),
					n
				);
			}
			function jn(e, t, n) {
				let o = (e) => {
					let o = (
						Array.isArray(e) || e instanceof NodeList
							? Array.from(e)
							: [e]
					).filter((e) => e instanceof t);
					0 === o.length
						? Sn('select(): No elements found with', e)
						: n(o[0], ...o.slice(1));
				};
				'string' == typeof e
					? (function (e) {
							'loading' !== kn.readyState
								? e()
								: wn(
										kn,
										'DOMContentLoaded',
										() => {
											e();
										},
										{ once: !0 }
									);
						})(() => {
							o(kn.querySelectorAll(e));
						})
					: o(e);
			}
			var Ln = { css: Tn };
			function Cn(e) {
				return (...t) => {
					let n = Ln[e];
					return n || xn(e), n(...t);
				};
			}
			var Dn = {},
				An = Cn('html');
			function In(e) {
				let t = {};
				return new Proxy(e, {
					get: (e, n) => (
						t[n] ||
							(t[n] = (...t) => {
								let o = e?.[n];
								return o || xn(String(n)), o.apply(e, t);
							}),
						t[n]
					),
				});
			}
			Cn('h'), Cn('useCustomRouterData');
			var On = In(Dn);
			async function Pn(e) {
				let t = 'string' == typeof e ? e : e.href;
				if (!t) return;
				let n = kn.createElement('link');
				(n.rel = 'preload'), (n.as = 'style'), (n.href = t);
				let o = new Promise((e) => {
					setTimeout(e, 2e3),
						wn(n, 'load', e, { once: !0 }),
						wn(
							n,
							'error',
							() => {
								Sn(`Failed to load stylesheet ${t}`), e({});
							},
							{ once: !0 }
						);
				});
				kn.head.appendChild(n), await o, n.remove();
			}
			Cn('useTerms'),
				Cn('useTotal'),
				Cn('useResults'),
				Cn('useParams'),
				Cn('useGroups'),
				Cn('useTotalHitCount'),
				Cn('useLoading'),
				Cn('useInput'),
				Cn('useLang'),
				Cn('useTranslate'),
				new (class {
					constructor(e) {
						(this.c = !1),
							(this.i = new yn()),
							(this.t = (function () {
								let e,
									t = new bn('lazyValue');
								return Object.assign(
									(n) => {
										void 0 !== e
											? n(e)
											: t.once('value', (t) => {
													(e = t.value), n(e);
												});
									},
									{
										get: () => e,
										provide: (n) => {
											if (void 0 !== e)
												throw new Error(
													'Value already provided'
												);
											(e = n),
												t.emit('value', { value: n });
										},
									}
								);
							})()),
							(this.loaded = !1),
							(this.close = this.s('close')),
							(this.setLang = this.s('setLang')),
							(this.addTranslation = this.s('addTranslation')),
							(this.updateGroups = this.s('updateGroups')),
							(this.setCustomRouterData = this.s(
								'setCustomRouterData'
							)),
							(this.updateParams = this.s('updateParams')),
							(this.activateGroup = this.s('activateGroup')),
							(this.clearGroup = this.s('clearGroup')),
							(this.preload = async () => {
								await this.l(),
									await new Promise((e) => {
										this.t(e);
									});
							}),
							(this.f = (e) => {
								(e.target instanceof HTMLAnchorElement &&
									(e.ctrlKey ||
										e.shiftKey ||
										e.metaKey ||
										2 === e.which)) ||
									(e.preventDefault(), this.toggle());
							});
						let t = e.instanceId ?? 'fdk';
						(this.e = e), (this.n = new bn(this));
						let n = {
							instanceId: t,
							utils: In(Ln),
							preact: On,
							options: { ...e, instanceId: t },
						};
						this.n.emit('init', n),
							(this.e = n.options),
							this.emitLoadingEvents(),
							(this.m() ||
								!1 === e.modal ||
								('boolean' != typeof e.modal && e.container)) &&
								this.open();
					}
					emitLoadingEvents() {
						let e,
							t = this.n,
							n = 0,
							o = !1,
							r = () => {
								n++,
									!e &&
										(e = setTimeout(() => {
											(e = void 0),
												o ||
													((o = !0),
													t.emit('loading', {}),
													this.t((e) => {
														e.state.loading = o;
													}));
										}, this.e.loadingThrottle ?? 1e3));
							},
							i = () => {
								setTimeout(() => {
									n--,
										!(n > 0) &&
											(clearTimeout(e),
											(e = void 0),
											o &&
												((o = !1),
												t.emit('loading-done', {}),
												this.t((e) => {
													e.state.loading = o;
												})));
								}, 10);
							};
						t.on('fetch', r),
							t.on('fetch-done', i),
							t.once('request-open', (e) => {
								e.preloaded || (r(), t.once('loaded', i));
							});
					}
					get customRouterData() {
						let e = this.t.get();
						return (
							e ||
								xn(
									'.customRouterData — See https://findk.it/customRouterData'
								),
							e?.getCustomRouterData() ??
								this.e.defaultCustomRouterData
						);
					}
					get groups() {
						return this.t.get()?.getGroups() ?? this.e.groups ?? [];
					}
					get params() {
						return (
							this.t.get()?.getParams() ??
							this.e.params ?? { tagQuery: [] }
						);
					}
					on(e, t) {
						return this.n.on(e, t);
					}
					once(e, t) {
						return this.n.once(e, t);
					}
					get usedTerms() {
						return this.t.get()?.state.usedTerms ?? '';
					}
					get terms() {
						return this.usedTerms;
					}
					get nextTerms() {
						return this.t.get()?.getNextTerms() ?? '';
					}
					get status() {
						return this.t.get()?.state.status ?? 'waiting';
					}
					dispose() {
						this.close(), this.i.dispose();
					}
					s(e) {
						return (...t) => {
							this.t((n) => {
								n[e](...t);
							});
						};
					}
					get id() {
						return this.e.instanceId ?? 'fdk';
					}
					get separator() {
						return this.e.separator ?? '_';
					}
					get searchKey() {
						return (
							this.e.searchKey ?? this.id + this.separator + 'q'
						);
					}
					m() {
						if (typeof window > 'u') return !1;
						let e = location.search;
						return (
							'hash' === this.e.router &&
								(e = location.hash.slice(1)),
							new URLSearchParams(e).has(this.searchKey)
						);
					}
					p() {
						let e = [];
						return (
							!this.e.load &&
								!1 !== this.e.builtinStyles &&
								e.push({
									href: En('styles.css'),
									layer: 'findkit.core',
								}),
							this.e.styleSheet &&
								e.push({
									href: this.e.styleSheet,
									layer: 'findkit.user',
								}),
							e
						);
					}
					open(e, t) {
						this.n.emit('request-open', {
							preloaded: !!this.t.get(),
						}),
							this.l(),
							this.t((n) => {
								n.open(e, t);
							});
					}
					toggle() {
						this.open(void 0, { toggle: !0 });
					}
					search(e) {
						this.open(e);
					}
					async h() {
						let e,
							t = Promise.all(this.p().map(Pn));
						return (
							(e = this.e.load
								? this.e.load()
								: (async function (e, t) {
										let n = window,
											o = `${e}_promise`;
										if (n[o]) return n[o];
										let r = new Promise((n, o) => {
											let r = kn.createElement('script');
											r.type = 'module';
											let i = setTimeout(() => {
												o(
													new Error(
														`[findkit] Timeout loading script ${t} with ${e}`
													)
												);
											}, 1e4);
											Object.assign(window, {
												[e](t) {
													delete window[e],
														clearTimeout(i),
														r.remove(),
														n(t);
												},
											}),
												(r.src = t),
												kn.head.appendChild(r);
										});
										return (n[o] = r), r;
									})(
										'FINDKIT_LOADED_1.6.1',
										En('implementation.js')
									).then((e) => ({ js: e }))),
							await t,
							await e
						);
					}
					async l() {
						if (this.c || this.t.get()) return;
						let e =
							(function (e) {
								if (e.searchEndpoint) return e.searchEndpoint;
								if (e.publicToken)
									return (function (e) {
										let t = 'c',
											n = 'search',
											o = e.split(':', 2)[1];
										o &&
											'eu-north-1' !== o &&
											(n = `search-${o}`);
										try {
											let e = new URLSearchParams(
												location.hash.slice(1)
											);
											(t =
												e.get('__findkit_version') ||
												t),
												(n =
													e.get(
														'__findkit_subdomain'
													) || n);
										} catch {}
										return `https://${n}.findkit.com/${t}/${e}/search?p=${e}`;
									})(e.publicToken);
								throw new Error(
									'[findkit] publicToken or searchEndpoint is required'
								);
							})(this.e) + '&warmup';
						fetch(e, {
							method: 'POST',
							headers: { 'Content-Type': 'text/plain' },
							body: '{}',
						}).catch(() => {}),
							(this.c = !0);
						let t = await this.h();
						Object.assign(Ln, t.js), Object.assign(Dn, t.js.preact);
						let { styleSheet: n, load: o, css: r, ...i } = this.e,
							a = this.p();
						t.css && a.push({ css: t.css, layer: 'findkit.core' }),
							r && a.push({ css: r, layer: 'findkit.user' });
						let s = (e) => {
							this.i.create(() => {
								let { engine: n, host: o } = t.js._init({
									...i,
									container: e,
									layeredCSS: a,
									instanceId: this.id,
									events: this.n,
									searchEndpoint: this.e.searchEndpoint,
								});
								return (
									(this.c = !0),
									(this.container = o),
									(this.loaded = !0),
									this.t.provide(n),
									this.n.emit('loaded', { container: o }),
									n.start(),
									n.dispose
								);
							});
						};
						this.e.container
							? jn(this.e.container, Element, s)
							: s();
					}
					openFrom(e) {
						let t = this.i.child();
						return (
							jn(e, HTMLElement, (...e) => {
								for (let n of e)
									t.create(() => wn(n, 'click', this.f)),
										t.create(() =>
											wn(n, 'keydown', (e) => {
												e.target instanceof
													HTMLElement &&
													'Enter' === e.key &&
													'button' ===
														e.target.role &&
													(e.preventDefault(),
													this.toggle());
											})
										),
										t.create(() =>
											wn(n, 'mouseover', this.preload, {
												once: !0,
												passive: !0,
											})
										);
								e.some((e) => e.dataset.clicked) && this.open();
							}),
							t.dispose
						);
					}
					bindInput(e) {
						let t = this.i.child();
						return (
							jn(e, HTMLInputElement, (...e) => {
								for (let n of e)
									t.create(() =>
										wn(n, 'focus', this.preload)
									),
										this.t((e) => {
											t.create(() => e.bindInput(n));
										});
							}),
							t.dispose
						);
					}
				})({
					publicToken: 'pLZGwMPvn:eu-north-1',
					container: '.findkit-overlay-container',
					infiniteScroll: !1,
					header: !1,
					groups: [
						{
							title: 'Sisältösivut',
							previewSize: 3,
							params: { tagQuery: [['wp_post_type/page']] },
						},
						{
							title: 'Uutiset',
							previewSize: 3,
							params: { tagQuery: [['wp_post_type/post']] },
						},
						{
							title: 'Koulutukset',
							previewSize: 3,
							params: { tagQuery: [['wp_post_type/training']] },
						},
					],
					slots: {
						Group: (e) => An`
				<div>
					<h2 class="findkit--group-title">${e.title}</h2>
					<p class="findkit-total-results-count">
						${e.total} hakutulosta
					</p>
					<${e.parts.Hits} />
					${
						e.total > 0
							? An`
                        <${e.parts.ShowAllLink} ...${e}>
                            <div class="findkit--link-text">
                                Katso kaikki
                            </div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="23" height="18" viewBox="0 0 23 18" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M13.6666 0.332031L11.6666 2.33203L16.9999 7.66536H0.333252V10.332H16.9999L11.6666 15.6654L13.6666 17.6654L22.3333 8.9987L13.6666 0.332031Z" fill="black"/>
                            </svg>
                        </${e.parts.ShowAllLink}>
                    `
							: 'Ei hakutuloksia'
					}
				</div>
			`,
						Hit(e) {
							const t = e.hit.tags
								.filter((e) =>
									e.startsWith('opehuone-search-label/')
								)
								.map((e) =>
									e.replace('opehuone-search-label/', '')
								);
							return An`
				<div>
					${
						t.length > 0 &&
						t.map(
							(e) => An`<div className="findkit-result-tag">
								<span>${e}</span>
							</div>`
						)
					}
					<h2 class="findkit-result-header">
						<a class="findkit-result-link" href=${e.hit.url}
							>${e.hit.title}</a
						>
					</h2>
					<${e.parts.Highlight} />
				</div>
			`;
						},
						Results: (e) => An`
                <${e.parts.BackLink} ...${e}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="23" height="18" viewBox="0 0 23 18" fill="none">
                        <g transform="scale(-1, 1) translate(-23, 0)"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.6666 0.332031L11.6666 2.33203L16.9999 7.66536H0.333252V10.332H16.9999L11.6666 15.6654L13.6666 17.6654L22.3333 8.9987L13.6666 0.332031Z" fill="black"/></g>
                    </svg>

                    <div class="findkit--link-text">
                        Takaisin
                    </div>
                </${e.parts.BackLink}>
                <h2 class="findkit--group-title">${e.title}</h2>
                <p class="findkit-total-results-count">${e.total} hakutulosta</p>
                <${e.parts.Hits} />
                <${e.parts.Footer} />
            `,
					},
					css: Tn`
		:host {
			--findkit--brand-color: #1a1a1a;
			--findkit--background-color: #0000ff;
		}

		.findkit--message {
			display: none;
		}

		.findkit--modal {
			background-color: var(--findkit--background-color);
		}

		.findkit--hit {
			background-color: #ffffff;
			margin-bottom: 1.25rem;
			padding: 1rem 1.25rem 1.25rem 1.25rem;
		}

		.findkit--highlight {
			padding: 0;
		}

		.findkit--em {
			background-color: #efeff0;
			color: #000000;
		}

		.findkit--hit h2 {
			margin-top: 0;
			margin-bottom: 0.65rem;
			color: #1a1a1a;
			font-size: 20px;
			font-style: normal;
			font-weight: 500;
			line-height: 150%;
		}

		.findkit--hit h2 > a {
			color: #1a1a1a;
			text-decoration: none;
		}

		.findkit--hit h2 > a:hover {
			text-decoration: underline;
		}

		.findkit--group-title {
			font-size: 2rem;
			font-weight: 400;
			margin-left: 0;
			margin-bottom: 0;
			border-bottom-style: none;
		}

		.findkit--single-group-link {
			border-bottom: none;
			padding-left: 0;
			margin-left: 0;
		}

		.findkit--link-text {
			margin-right: 1rem;
			font-weight: 500;
		}

		.findkit-total-results-count {
			margin-top: 0;
			font-weight: 400;
			font-size: 1.3rem;
			margin-bottom: 2.5rem;
		}

		.findkit--back-link {
			border-bottom: none;
			margin-left: 0;
			margin-bottom: 2rem;
			padding-top: 2rem;
			padding-left: 0;

			.findkit--link-text {
				font-weight: 500;
				margin-right: 0;
				margin-left: 1rem;
			}
		}

		.findkit--content {
			margin-bottom: 2rem;
			padding-top: 1rem;
		}

		.findkit--group-header-footer-spacing {
			//margin-top: 0;
			padding-top: 0;
		}

		.findkit--hover-bg {
			display: none;
		}

		.findkit--footer {
			padding-left: 0px;
		}

		.findkit--load-more-button {
			display: inline-flex;
			justify-content: center;
			align-items: center;
			gap: 10px;
			font-weight: 500;
			color: #fff;
			background-color: #000;
			text-align: center;
			text-decoration: none;
			white-space: normal;
			vertical-align: middle;
			user-select: none;
			border: 2px solid #000;
			padding: 10px 32px;
			font-size: 1rem;
			border-radius: 0;
			line-height: 1.5;
			min-height: 56px;
			cursor: pointer;
		}

		.findkit--load-more-button:hover {
			color: #000;
			background-color: transparent;
			text-decoration: none;
		}

		.findkit-result-tag {
			color: black;
			display: inline-block;
			background-color: #e6e6e6;
			font-size: 10px;
			line-height: 24px;
			border-radius: 24px;
			padding: 0px 12px;
			margin-bottom: 10px;
			font-weight: 500;
			margin-right: 12px;
		}
	`,
				}).bindInput('#header-search-input');
			const Mn = document.getElementById('header-search-toggle'),
				Nn = document.getElementById('mobile-panel-toggle'),
				qn = document.getElementById('header-search-input'),
				Qn = document.getElementById('clear-search'),
				Rn = document.querySelector('.search-header__close-button');
			function Fn() {
				document.body.style.position = 'initial';
				const e = 'true' === Mn.getAttribute('aria-expanded'),
					t = document.getElementById('main'),
					n = document.getElementById('main-menu-nav'),
					o = document.querySelector('footer .hds-koros'),
					r = document.getElementById('header-search-input');
				e
					? (r?.focus(),
						(n.style.display = 'none'),
						(t.style.display = 'none'),
						(o.style.backgroundColor = '#EFEFF0'))
					: ((n.style.display = 'block'),
						(t.style.display = 'block'),
						(o.style.backgroundColor = '#FFFFFF'));
			}
			Mn?.addEventListener('click', (e) => {
				Fn();
			}),
				Rn?.addEventListener('click', () => {
					Mn.setAttribute('aria-expanded', 'false');
					const e = document.getElementById('header-search');
					e?.classList.remove('active'),
						e?.setAttribute('hidden', 'true'),
						Fn();
				}),
				Nn?.addEventListener('click', (e) => {
					document.getElementById('main').style.display = 'block';
				}),
				Qn?.addEventListener('click', () => {
					if (!qn) return;
					(qn.value = ''), qn.focus();
					const e = new Event('input', { bubbles: !0 });
					qn.dispatchEvent(e);
				});
			const Hn = (e) => {
					const t = new URLSearchParams(window.location.search).get(
						e
					);
					return t ? t.split(',') : [];
				},
				$n = (e, t) => {
					const n = new URLSearchParams();
					return (
						n.append('action', e),
						t.forEach((e) => {
							Hn(e).forEach((t) => n.append(e, t));
						}),
						n
					);
				},
				Bn = r('opehuone-variables'),
				Xn = document.querySelector('.posts-archive__load-more-btn'),
				Un = r('opehuone-variables'),
				zn = document.querySelector('#posts-archive-results'),
				Yn = document.querySelector('#training-archive-results'),
				Wn = document.querySelector('#archive-number-of-posts'),
				Gn = ['cornerlabels[]', 'category[]', 'post_theme[]'],
				Zn = ['cornerlabels[]', 'training_theme[]'],
				Vn = (e, t) => {
					const n = new URLSearchParams(window.location.search);
					t.forEach((t) => {
						const o = ((e, t) => {
							const n = t.replace(/([\[\]])/g, '\\$1'),
								o = e.querySelectorAll(
									`input[type="checkbox"][name="${n}"]:checked`
								);
							return Array.from(o).map((e) => e.value);
						})(e, t);
						n.delete(t), o.length > 0 && n.set(t, o.join(','));
					}),
						window.history.replaceState(
							{},
							'',
							window.location.pathname + '?' + n.toString()
						);
				},
				Jn = (e) => {
					const t = e.querySelector('.checkbox-filter__filter-btn'),
						n = e.querySelectorAll(
							'.checkbox-filter__checkbox-input:checked'
						),
						o = t.dataset.originalLabel || t.textContent;
					if (0 === n.length) return void (t.textContent = o);
					const r = Array.from(n).map(
						(e) => e.closest('label')?.textContent.trim() || e.value
					);
					1 === r.length
						? (t.textContent = r[0])
						: (t.textContent = `${r[0]} + ${r.length - 1}`);
				},
				Kn = (e, t, n, o) => {
					((e, t) => {
						t.forEach((t) => {
							const n = Hn(t);
							n.length &&
								e
									.querySelectorAll(`input[name="${t}"]`)
									.forEach((e) => {
										n.includes(e.value) && (e.checked = !0);
									});
						});
					})(e, t),
						Vn(e, t),
						t.forEach((t) => {
							const n = e
								.querySelector(`input[name="${t}"]`)
								?.closest(
									'.posts-archive__select-filter-wrapper'
								);
							n && Jn(n);
						}),
						e
							.querySelector('#archive-submit-button')
							?.addEventListener('click', async (e) => {
								e.preventDefault(),
									await (async (e, t, n, o = {}) => {
										const r = $n(e, o);
										try {
											const e = await fetch(Un.ajaxUrl, {
												method: 'POST',
												headers: {
													'Content-Type':
														'application/x-www-form-urlencoded',
												},
												body: r,
											});
											if (!e.ok)
												throw new Error(
													`HTTP error! Status: ${e.status}`
												);
											const o = await e.json();
											t && (t.innerHTML = o.data.output),
												n &&
													(n.innerHTML =
														o.data.totalPosts),
												(i = o.data.totalPosts),
												Xn.classList.remove(
													'is-disabled'
												),
												Xn.setAttribute(
													'data-total-posts',
													i
												),
												Xn.setAttribute(
													'data-posts-offset',
													15
												),
												i <= 15 &&
													Xn.classList.add(
														'is-disabled'
													);
										} catch (e) {
											console.error('AJAX Error:', e);
										}
										var i;
									})(n, o, Wn, t);
							}),
						e
							.querySelectorAll(
								'.checkbox-filter__checkbox-input'
							)
							.forEach((n) => {
								const o = n.closest(
									'.posts-archive__select-filter-wrapper'
								);
								n.addEventListener('change', () => {
									Vn(e, t), Jn(o);
								});
							}),
						(() => {
							const e = document.querySelectorAll(
								'.checkbox-filter__filter-btn'
							);
							e.forEach((e) => {
								const t =
									e.getAttribute('aria-label') ||
									'Näytä valinnat';
								e.addEventListener('click', () => {
									const n =
										'true' ===
										e.getAttribute('aria-expanded');
									e.setAttribute(
										'aria-expanded',
										(!n).toString()
									),
										e.setAttribute(
											'aria-label',
											n ? t : 'Piilota valinnat'
										);
								}),
									e.addEventListener('keydown', (t) => {
										('Enter' !== t.key && ' ' !== t.key) ||
											(t.preventDefault(), e.click());
									});
							}),
								document
									.querySelectorAll(
										'.checkbox-filter__checkbox-input'
									)
									.forEach((e) => {
										e.addEventListener('keydown', (t) => {
											('Enter' !== t.key &&
												' ' !== t.key) ||
												(t.preventDefault(),
												(e.checked = !e.checked),
												e.dispatchEvent(
													new Event('change')
												));
										});
									}),
								document.addEventListener('click', (t) => {
									e.forEach((e) => {
										const n = e.closest(
												'.posts-archive__select-filter-wrapper'
											),
											o =
												e.getAttribute('aria-label') ||
												'Näytä valinnat';
										n.contains(t.target) ||
											(e.setAttribute(
												'aria-expanded',
												'false'
											),
											e.setAttribute('aria-label', o));
									});
								});
						})(),
						((e, t) => {
							document
								.querySelectorAll(
									'.checkbox-filter__checkboxes-reset-btn'
								)
								.forEach((n) => {
									n.addEventListener('click', () => {
										const o = n.closest(
											'.posts-archive__select-filter-wrapper'
										);
										o &&
											(o
												.querySelectorAll(
													'.checkbox-filter__checkbox-input:checked'
												)
												.forEach((e) => {
													e.checked = !1;
												}),
											Vn(e, t),
											Jn(o));
									});
								});
						})(e, t),
						((e, t, n) => {
							Xn.addEventListener('click', (o) => {
								o.preventDefault(),
									Xn.classList.add('is-disabled');
								const r = parseInt(
										Xn.getAttribute('data-posts-offset')
									),
									i = $n(e, t);
								i.append('userId', Bn.userId),
									i.append('offset', r),
									fetch(Bn.ajaxUrl, {
										method: 'POST',
										headers: {
											'Content-Type':
												'application/x-www-form-urlencoded',
										},
										body: i,
									})
										.then((e) => {
											if (!e.ok)
												throw new Error(
													`HTTP error! Status: ${e.status}`
												);
											return e.json();
										})
										.then((e) => {
											n &&
												n.insertAdjacentHTML(
													'beforeend',
													e.data.output
												),
												((e) => {
													const t = parseInt(
															Xn.getAttribute(
																'data-total-posts'
															)
														),
														n = 15 + e;
													Xn.setAttribute(
														'data-posts-offset',
														n
													),
														n < t &&
															Xn.classList.remove(
																'is-disabled'
															);
												})(r);
										})
										.catch((e) =>
											console.error('AJAX Error:', e)
										);
							});
						})(n, t, o);
				},
				eo = jQuery('.wikipedia-opener'),
				to = () => {
					(() => {
						const e = jQuery(
							'.actions-wrapper__list-item--wikipedia'
						);
						e.on('click', (t) => {
							t.preventDefault(),
								e.toggleClass('open'),
								eo.toggle();
						});
					})();
				},
				no = () => {
					jQuery('.sidebar-box__accordion-button').on(
						'click',
						function (e) {
							e.preventDefault();
							const t = jQuery(this),
								n = jQuery('#' + t.attr('aria-controls')),
								o = 'true' !== t.attr('aria-expanded');
							var r, i;
							t.attr('aria-expanded', String(o)),
								t.toggleClass('open', o),
								n.toggle(o),
								(r = t.data('box-id')),
								(i = o),
								'undefined' != typeof opehuone_js &&
									opehuone_js.is_logged_in &&
									r &&
									jQuery.post(opehuone_js.ajax_url, {
										action: 'opehuone_sidebar_box_accordion_states',
										nonce: opehuone_js.opehuone_nonce,
										box: r,
										open: i ? '1' : '0',
									});
						}
					);
				};
			function oo(e, t) {
				const n = 'true' === e.attr(t);
				e.attr(t, n ? 'false' : 'true');
			}
			function ro(e) {
				e.find('a, button, input, select, textarea').each(function () {
					const e = jQuery(this),
						t = e.attr('tabindex');
					void 0 === t || '0' === t
						? e.attr('tabindex', '-1')
						: e.attr('tabindex', '0');
				});
			}
			const io = {
					init() {
						jQuery(function (e) {
							const t = e('.dock'),
								n = e('.whole-dock');
							(() => {
								const e = window.location.hash;
								if (e) {
									const t = document.querySelector(e);
									t && o(t);
								}
							})(),
								document
									.querySelectorAll(
										'.wp-block-post-content a'
									)
									.forEach((e) => {
										e.addEventListener('click', (t) => {
											const n = e.getAttribute('href');
											if (n && -1 !== n.indexOf('#')) {
												t.preventDefault();
												const e = '#' + n.split('#')[1],
													r =
														document.querySelector(
															e
														);
												r && o(r);
											}
										});
									}),
								k(),
								document.addEventListener('click', (e) => {
									const t = e.target.closest(
										'.service-failure__toggler'
									);
									if (!t) return;
									const n = t.closest('.service-failure');
									n &&
										n.classList.toggle(
											'service-failure--read-more-open'
										);
								}),
								document.addEventListener('click', (e) => {
									let t = e.target.closest('.b-post__pinner');
									if (
										(t ||
											(t = e.target.closest('.pin-btn')),
										!t)
									)
										return;
									const n = t.getAttribute('data-action'),
										o = t.getAttribute('data-post-id');
									n && o
										? fetch(Et.ajaxUrl, {
												method: 'POST',
												headers: {
													'Content-Type':
														'application/x-www-form-urlencoded',
												},
												body: new URLSearchParams({
													action: n,
													userId: Et.userId,
													postId: o,
													nonce: Et.opehuoneNonce,
												}),
											})
												.then((e) => {
													if (!e.ok)
														throw new Error(
															`HTTP error! Status: ${e.status}`
														);
													return e.json();
												})
												.then((e) => {
													Lt(o, 'favs_add' === n),
														jt(
															e?.data
																?.favoritesBoxMarkup
														);
												})
												.catch((e) =>
													console.error(
														'AJAX Error:',
														e
													)
												)
										: console.error(
												'Missing data attributes: action or postId.'
											);
								}),
								document.addEventListener('click', (e) => {
									const t =
										e.target.closest('.remove-fav-button');
									if (!t) return;
									const n = t.getAttribute('data-action'),
										o = t.getAttribute('data-post-id');
									n && o
										? confirm(
												'Haluatko varmasti poistaa tämän linkin omista kirjanmerkeistäsi?'
											) &&
											fetch(Et.ajaxUrl, {
												method: 'POST',
												headers: {
													'Content-Type':
														'application/x-www-form-urlencoded',
												},
												body: new URLSearchParams({
													action: n,
													userId: Et.userId,
													postId: o,
													nonce: Et.opehuoneNonce,
												}),
											})
												.then((e) => {
													if (!e.ok)
														throw new Error(
															`HTTP error! Status: ${e.status}`
														);
													return e.json();
												})
												.then((e) => {
													Lt(o, !1),
														jt(
															e?.data
																?.favoritesBoxMarkup
														);
												})
												.catch((e) =>
													console.error(
														'AJAX Error:',
														e
													)
												)
										: console.error(
												'Missing data attributes: action or postId.'
											);
								}),
								document.addEventListener('click', (e) => {
									const t =
										e.target.closest('.edit-favs-button');
									if (!t || t.disabled) return;
									const { userFavsBox: n, userFavList: o } =
											Tt(),
										r = t.querySelector('span');
									if (!n || !o || !r) return;
									n.classList.toggle(
										'user-favs-box__modification-ongoing'
									);
									const i = n.classList.contains(
										'user-favs-box__modification-ongoing'
									);
									i ? Dt() : At(),
										(r.textContent = i
											? 'Poistu muokkaustilasta'
											: 'Muokkaa');
								}),
								Mt(
									document.querySelector(
										'#front-page-filter-posts'
									),
									!1
								),
								Mt(
									document.querySelector(
										'#front-page-filter-training'
									),
									!1
								),
								Mt(
									document.querySelector(
										'#front-page-filter-pages'
									),
									!0
								),
								(() => {
									const e = document.querySelector(
										'.posts-archive-filtering'
									);
									if (e)
										return void Kn(
											e,
											Gn,
											'update_post_archive_results',
											zn
										);
									const t = document.querySelector(
										'.training-archive-filtering'
									);
									t &&
										(Kn(
											t,
											Zn,
											'update_training_archive_results',
											Yn
										),
										window.location.search.includes(
											'training_theme'
										) &&
											t.scrollIntoView({
												behavior: 'smooth',
												block: 'start',
											}));
								})(),
								qt &&
									Qt &&
									qt.addEventListener('click', () => {
										const e = qt.closest(
											'.profile-opener-wrapper'
										);
										if (e) {
											const t = e.classList.toggle(
												'profile-opener-wrapper--dropdown-open'
											);
											qt.setAttribute('aria-expanded', t),
												qt.setAttribute(
													'aria-label',
													t
														? 'Sulje profiilivalinnat'
														: 'Avaa profiilivalinnat'
												);
										}
									}),
								Rt(),
								Ft(),
								Ht(),
								$t(),
								Bt(),
								vn(),
								ln(),
								to(),
								document.addEventListener('click', (e) => {
									const t = e.target.closest(
										'.service-notice__toggler'
									);
									if (!t) return;
									const n = t.closest('.service-notice');
									if (n) {
										n.classList.toggle(
											'service-notice--read-more-open'
										);
										const e = t.querySelector(
											'.service-notice__toggler-text'
										);
										e &&
											(e.textContent =
												n.classList.contains(
													'service-notice--read-more-open'
												)
													? 'Sulje'
													: 'Lue lisää');
									}
								}),
								(() => {
									const e = (e) =>
										'opehuone_service_notice_' +
										e.dataset.noticeId;
									document
										.querySelectorAll('.service-notice')
										.forEach((t) => {
											'closed' ===
												localStorage.getItem(e(t)) &&
												t.remove();
										}),
										document.addEventListener(
											'click',
											(t) => {
												const n = t.target.closest(
													'.service-notice__close'
												);
												if (!n) return;
												const o =
													n.closest(
														'.service-notice'
													);
												localStorage.setItem(
													e(o),
													'closed'
												),
													o.remove();
											}
										);
								})(),
								no(),
								e('.dock-toggler').on('click', (o) => {
									o.preventDefault(),
										e('body').toggleClass(
											'whole-dock-opened'
										),
										oo(t, 'aria-hidden'),
										oo(n, 'aria-hidden'),
										ro(t),
										ro(n);
								});
						});
					},
					finalize() {},
				},
				ao = document.querySelector(
					'.user-settings-form__submit-button'
				),
				so = r('opehuone-variables'),
				lo = {
					init() {
						const e = document.getElementById('user-settings');
						e &&
							e.addEventListener('submit', function (t) {
								t.preventDefault(),
									ao.classList.add('is-disabled');
								const n = ao.textContent;
								ao.textContent = 'Asetuksia päivitetään';
								const o = new FormData(e),
									r = {};
								o.forEach((e, t) => {
									'cornerlabels[]' === t
										? ((r[t] = r[t] || []), r[t].push(e))
										: (r[t] = e);
								}),
									fetch(so.ajaxUrl, {
										method: 'POST',
										headers: {
											'Content-Type':
												'application/x-www-form-urlencoded',
										},
										body: new URLSearchParams({
											action: 'update_user_settings',
											userId: so.userId,
											cornerLabels: r['cornerlabels[]'],
											nonce: so.opehuoneNonce,
										}),
									})
										.then((e) => {
											if (!e.ok)
												throw new Error(
													`HTTP error! Status: ${e.status}`
												);
											return e.json();
										})
										.then(() => {
											(ao.textContent =
												'Asetukset päivitetty'),
												setTimeout(() => {
													ao.classList.remove(
														'is-disabled'
													),
														(ao.textContent = n);
												}, 3e3);
										})
										.catch((e) =>
											console.error('AJAX Error:', e)
										);
							});
					},
					finalize() {},
				},
				co = {
					init() {
						Ot();
					},
					finalize() {},
				},
				uo = {
					init() {
						vn();
						const e = document.getElementById('dock-settings-list'),
							t = jQuery('.dock-settings-list__move-up'),
							n = jQuery('.dock-settings-list__move-down'),
							o = jQuery('#new-dock-list'),
							r = St.create(e, {
								handle: '.dock-settings-list__drag',
								dragClass:
									'dock-settings-list__item--drag-item',
								animation: 150,
								dataIdAttr: 'data-id',
								onSort: () => {
									const e = r.toArray();
									o.val(e.join());
								},
							}),
							i = (e, t) => {
								if (!1 === ['up', 'down'].includes(t))
									return !1;
								if (void 0 === e.attr('data-id')) return !1;
								let n = e.attr('data-id'),
									i = r.toArray(),
									a = i.indexOf(n);
								i.splice(a, 1),
									'down' === t
										? i.splice(a + 1, 0, n)
										: 'up' === t && i.splice(a - 1, 0, n),
									r.sort(i, !0);
								const s = r.toArray();
								o.val(s.join());
							},
							a = jQuery('#dock-settings'),
							s = jQuery('#settings-submit');
						a.submit(function (e) {
							s.addClass('is-disabled'), e.preventDefault();
							const t = jQuery('#user-settings-notifications');
							t.html('Asetuksia päivitetään...'),
								t.fadeIn('100'),
								jQuery.ajax({
									url: opehuone_js.ajax_url,
									type: 'POST',
									data: {
										action: 'update_user_dock',
										newDock: o.val(),
										userId: opehuone_js.user_id,
									},
									success: function () {
										s.removeClass('is-disabled'),
											setTimeout(() => {
												t.html('Asetukset päivitetty.'),
													setTimeout(() => {
														t.fadeOut();
													}, 500);
											}, 100);
									},
								});
						}),
							t.on('click', (e) => {
								e.preventDefault();
								const t = jQuery(e.currentTarget);
								i(t.closest('.dock-settings-list__item'), 'up');
							}),
							n.on('click', (e) => {
								e.preventDefault();
								const t = jQuery(e.currentTarget);
								i(
									t.closest('.dock-settings-list__item'),
									'down'
								);
							});
					},
					finalize() {},
				},
				ho = new (class {
					constructor(e) {
						this.routes = e;
					}
					fire(e, t = 'init', n) {
						'' !== e &&
							this.routes[e] &&
							'function' == typeof this.routes[e][t] &&
							this.routes[e][t](n);
					}
					loadEvents() {
						this.fire('common'),
							document.body.className
								.toLowerCase()
								.replace(/-/g, '_')
								.split(/\s+/)
								.map(t())
								.forEach((e) => {
									this.fire(e), this.fire(e, 'finalize');
								}),
							this.fire('common', 'finalize');
					}
				})({
					common: io,
					pageTemplateUserSettings: lo,
					pageTemplateWithSidemenu: co,
					pageTemplateDockSettings: uo,
				});
			document.addEventListener('DOMContentLoaded', () =>
				ho.loadEvents()
			);
		})();
})();
