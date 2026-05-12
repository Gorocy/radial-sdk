/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/radial_dex.json`.
 */
export type RadialDex = {
  "address": "GDfGSEUJmPbKrchRhEvbGxfiEBndPrxwhpjRGtvAg45Z",
  "metadata": {
    "name": "radialDex",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "Created with Anchor"
  },
  "instructions": [
    {
      "name": "acceptAdmin",
      "discriminator": [
        112,
        42,
        45,
        90,
        116,
        181,
        13,
        170
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "newAdmin",
          "signer": true
        }
      ],
      "args": []
    },
    {
      "name": "addKeeper",
      "discriminator": [
        73,
        181,
        232,
        2,
        99,
        47,
        150,
        179
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "keeper",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "arg",
                "path": "keeperAuthority"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "keeperAuthority",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "addLiquidity",
      "discriminator": [
        181,
        157,
        89,
        67,
        143,
        182,
        52,
        72
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "hubTokenMint"
        },
        {
          "name": "bin",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  105,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "bin.hub",
                "account": "binAccount"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              },
              {
                "kind": "account",
                "path": "bin.index",
                "account": "binAccount"
              }
            ]
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "position",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  115,
                  105,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "account",
                "path": "bin"
              }
            ]
          }
        },
        {
          "name": "userTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "userHubTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "binTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "bin"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "hubVaultTokenAta",
          "docs": [
            "Shared hub_vault ATA — authority must equal `bin.hub` (the hub PDA).",
            "Verified inline via constraint since hub Account is not in struct."
          ],
          "writable": true
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "amountX",
          "type": "u64"
        },
        {
          "name": "amountHub",
          "type": "u64"
        },
        {
          "name": "minLiquidityShare",
          "type": "u128"
        }
      ]
    },
    {
      "name": "addLiquidityCpmm",
      "discriminator": [
        86,
        116,
        139,
        135,
        144,
        150,
        56,
        38
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "bin"
          ]
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "hubTokenMint"
        },
        {
          "name": "bin",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  105,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "bin.hub",
                "account": "binAccount"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              },
              {
                "kind": "account",
                "path": "bin.index",
                "account": "binAccount"
              }
            ]
          }
        },
        {
          "name": "cpmmExt",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  112,
                  109,
                  109,
                  95,
                  101,
                  120,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "bin"
              }
            ]
          }
        },
        {
          "name": "lpMint",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  108,
                  112,
                  95,
                  109,
                  105,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "bin"
              }
            ]
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "userLpAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "lpMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "userTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "userHubTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "binTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "bin"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "hubVaultTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "lpTokenAmount",
          "type": "u64"
        },
        {
          "name": "maxTokenXIn",
          "type": "u64"
        },
        {
          "name": "maxHubTokenIn",
          "type": "u64"
        }
      ]
    },
    {
      "name": "adminWithdrawPolp",
      "discriminator": [
        140,
        47,
        30,
        219,
        108,
        24,
        235,
        245
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "vaultTokenAta",
          "docs": [
            "(transfer fails if owner mismatch)."
          ],
          "writable": true
        },
        {
          "name": "destinationTokenAta",
          "docs": [
            "(transfer fails if mint mismatch)."
          ],
          "writable": true
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "claimYieldExternal",
      "discriminator": [
        244,
        168,
        210,
        132,
        15,
        95,
        202,
        180
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda"
          ]
        },
        {
          "name": "keeper",
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "keeper"
              }
            ]
          }
        },
        {
          "name": "yieldProgram"
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "hubVaultTokenAta",
          "writable": true
        },
        {
          "name": "destinationTokenAta",
          "writable": true
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "closeKaminoVault",
      "discriminator": [
        213,
        226,
        146,
        238,
        121,
        235,
        151,
        126
      ],
      "accounts": [
        {
          "name": "hub",
          "docs": [
            "The hub this vault belongs to (read-only, seeds-verified)."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "docs": [
            "The yield vault to close."
          ],
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "mint",
          "type": "pubkey"
        },
        {
          "name": "vaultIndex",
          "type": "u8"
        }
      ]
    },
    {
      "name": "closeMarginfiVault",
      "discriminator": [
        207,
        191,
        77,
        142,
        51,
        135,
        34,
        97
      ],
      "accounts": [
        {
          "name": "hub",
          "docs": [
            "The hub this vault belongs to (read-only, seeds-verified)."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "docs": [
            "The yield vault to close."
          ],
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "mint",
          "type": "pubkey"
        },
        {
          "name": "vaultIndex",
          "type": "u8"
        }
      ]
    },
    {
      "name": "closeMarinadeVault",
      "discriminator": [
        187,
        40,
        80,
        47,
        144,
        56,
        102,
        199
      ],
      "accounts": [
        {
          "name": "hub",
          "docs": [
            "The hub this vault belongs to (read-only, seeds-verified)."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "docs": [
            "The yield vault to close."
          ],
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "mint",
          "type": "pubkey"
        },
        {
          "name": "vaultIndex",
          "type": "u8"
        }
      ]
    },
    {
      "name": "closeNativeStakeVault",
      "discriminator": [
        100,
        210,
        234,
        37,
        124,
        49,
        238,
        177
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "vault"
          ]
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  97,
                  116,
                  105,
                  118,
                  101,
                  95,
                  115,
                  116,
                  97,
                  107,
                  101,
                  95,
                  121,
                  105,
                  101,
                  108,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "crossBinSwap",
      "discriminator": [
        214,
        0,
        113,
        58,
        93,
        22,
        44,
        72
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "tokenAMint"
        },
        {
          "name": "tokenBMint"
        },
        {
          "name": "binA",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  105,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "bin_a.hub",
                "account": "binAccount"
              },
              {
                "kind": "account",
                "path": "tokenAMint"
              },
              {
                "kind": "account",
                "path": "bin_a.index",
                "account": "binAccount"
              }
            ]
          }
        },
        {
          "name": "binB",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  105,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "bin_b.hub",
                "account": "binAccount"
              },
              {
                "kind": "account",
                "path": "tokenBMint"
              },
              {
                "kind": "account",
                "path": "bin_b.index",
                "account": "binAccount"
              }
            ]
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "userTokenAAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenAMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "userTokenBAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenBMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "binATokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "binA"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenAMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "binBTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "binB"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenBMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": [
        {
          "name": "amountIn",
          "type": "u64"
        },
        {
          "name": "minAmountOut",
          "type": "u64"
        },
        {
          "name": "minHubEquivalent",
          "type": "u64"
        },
        {
          "name": "deadlineSlot",
          "type": "u64"
        }
      ]
    },
    {
      "name": "initialize",
      "discriminator": [
        175,
        175,
        109,
        31,
        13,
        152,
        155,
        237
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "arg",
                "path": "mint"
              }
            ]
          }
        },
        {
          "name": "volumeTracker",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  111,
                  108,
                  117,
                  109,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              }
            ]
          }
        },
        {
          "name": "mintAccount"
        },
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "mint",
          "type": "pubkey"
        },
        {
          "name": "binStepBps",
          "type": "u16"
        },
        {
          "name": "tMax",
          "type": "u8"
        }
      ]
    },
    {
      "name": "initializeCpmmBin",
      "discriminator": [
        97,
        134,
        162,
        234,
        12,
        24,
        227,
        196
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "hubTokenMint"
        },
        {
          "name": "bin",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  105,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              },
              {
                "kind": "const",
                "value": [
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ]
              }
            ]
          }
        },
        {
          "name": "cpmmExt",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  112,
                  109,
                  109,
                  95,
                  101,
                  120,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "bin"
              }
            ]
          }
        },
        {
          "name": "lpMint",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  108,
                  112,
                  95,
                  109,
                  105,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "bin"
              }
            ]
          }
        },
        {
          "name": "binTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "bin"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "creatorLpAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "creator"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "lpMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "creatorTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "creator"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "creatorHubTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "creator"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "hubVaultTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "creator",
          "writable": true,
          "signer": true
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "index",
          "type": "i64"
        },
        {
          "name": "amountXInit",
          "type": "u64"
        },
        {
          "name": "amountHubInit",
          "type": "u64"
        },
        {
          "name": "feeBps",
          "type": "u16"
        },
        {
          "name": "baseStepBps",
          "type": "u16"
        }
      ]
    },
    {
      "name": "initializeDlmmBin",
      "discriminator": [
        53,
        236,
        102,
        243,
        36,
        78,
        182,
        73
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "hubTokenMint"
        },
        {
          "name": "hubVaultTokenAta",
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "bin",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  105,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              },
              {
                "kind": "arg",
                "path": "index"
              }
            ]
          }
        },
        {
          "name": "binTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "bin"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "index",
          "type": "i64"
        },
        {
          "name": "curveType",
          "type": "u8"
        },
        {
          "name": "feeBps",
          "type": "u16"
        },
        {
          "name": "baseStepBps",
          "type": "u16"
        },
        {
          "name": "initialPrice",
          "type": "u64"
        }
      ]
    },
    {
      "name": "keeperRebalance",
      "discriminator": [
        158,
        65,
        87,
        10,
        252,
        92,
        9,
        169
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda"
          ]
        },
        {
          "name": "keeper",
          "writable": true,
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "keeper"
              }
            ]
          }
        },
        {
          "name": "volumeTracker",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  118,
                  111,
                  108,
                  117,
                  109,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "proposeAdmin",
      "discriminator": [
        121,
        214,
        199,
        212,
        87,
        39,
        117,
        234
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "admin",
          "signer": true
        }
      ],
      "args": [
        {
          "name": "newAdmin",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "reconcileKaminoBalance",
      "discriminator": [
        92,
        239,
        229,
        123,
        99,
        124,
        249,
        93
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "mint",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "reserve",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "ourCtokenAta"
        }
      ],
      "args": []
    },
    {
      "name": "reconcileMarginfiBalance",
      "discriminator": [
        38,
        17,
        62,
        50,
        79,
        39,
        36,
        21
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "mint",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "bank",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "ourShareAccount"
        }
      ],
      "args": []
    },
    {
      "name": "reconcileMarinadeBalance",
      "discriminator": [
        178,
        217,
        18,
        158,
        245,
        217,
        15,
        66
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "mint",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "marinadeState",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "ourMsolAta"
        }
      ],
      "args": []
    },
    {
      "name": "registerKaminoVault",
      "discriminator": [
        177,
        13,
        61,
        141,
        175,
        227,
        86,
        28
      ],
      "accounts": [
        {
          "name": "hub",
          "docs": [
            "The hub this vault belongs to (read-only, seeds-verified)."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "docs": [
            "The yield vault to register."
          ],
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "mint",
          "type": "pubkey"
        },
        {
          "name": "vaultIndex",
          "type": "u8"
        },
        {
          "name": "lendingMarket",
          "type": "pubkey"
        },
        {
          "name": "reserve",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "registerMarginfiVault",
      "discriminator": [
        114,
        193,
        11,
        219,
        142,
        93,
        190,
        61
      ],
      "accounts": [
        {
          "name": "hub",
          "docs": [
            "The hub this vault belongs to (read-only, seeds-verified)."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "docs": [
            "The yield vault to register."
          ],
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "mint",
          "type": "pubkey"
        },
        {
          "name": "vaultIndex",
          "type": "u8"
        },
        {
          "name": "group",
          "type": "pubkey"
        },
        {
          "name": "bank",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "registerMarinadeVault",
      "discriminator": [
        191,
        30,
        198,
        151,
        209,
        231,
        212,
        68
      ],
      "accounts": [
        {
          "name": "hub",
          "docs": [
            "The hub this vault belongs to (read-only, seeds-verified)."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "docs": [
            "The yield vault to register."
          ],
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "mint",
          "type": "pubkey"
        },
        {
          "name": "vaultIndex",
          "type": "u8"
        },
        {
          "name": "marinadeState",
          "type": "pubkey"
        },
        {
          "name": "reserve",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "registerNativeStakeVault",
      "discriminator": [
        169,
        202,
        214,
        70,
        83,
        253,
        137,
        207
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  97,
                  116,
                  105,
                  118,
                  101,
                  95,
                  115,
                  116,
                  97,
                  107,
                  101,
                  95,
                  121,
                  105,
                  101,
                  108,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "validatorVote",
          "type": "pubkey"
        },
        {
          "name": "bucketSizeLamports",
          "type": "u64"
        }
      ]
    },
    {
      "name": "removeKeeper",
      "discriminator": [
        193,
        167,
        169,
        215,
        44,
        36,
        88,
        247
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeper"
          ]
        },
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "keeper",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "keeper.authority",
                "account": "keeper"
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "removeLiquidity",
      "discriminator": [
        80,
        85,
        209,
        72,
        24,
        206,
        177,
        108
      ],
      "accounts": [
        {
          "name": "hub",
          "docs": [
            "Hub used as read-only signer for hub_vault → user transfer."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "bin"
          ]
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "hubTokenMint"
        },
        {
          "name": "bin",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  105,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              },
              {
                "kind": "account",
                "path": "bin.index",
                "account": "binAccount"
              }
            ]
          },
          "relations": [
            "position"
          ]
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "position",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  115,
                  105,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "account",
                "path": "bin"
              }
            ]
          }
        },
        {
          "name": "userTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "userHubTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "binTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "bin"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "hubVaultTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": [
        {
          "name": "liquidityBurn",
          "type": "u128"
        },
        {
          "name": "minTokenXOut",
          "type": "u64"
        },
        {
          "name": "minHubTokenOut",
          "type": "u64"
        }
      ]
    },
    {
      "name": "removeLiquidityCpmm",
      "discriminator": [
        197,
        1,
        171,
        17,
        12,
        157,
        17,
        224
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "bin"
          ]
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "hubTokenMint"
        },
        {
          "name": "bin",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  105,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "bin.hub",
                "account": "binAccount"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              },
              {
                "kind": "account",
                "path": "bin.index",
                "account": "binAccount"
              }
            ]
          }
        },
        {
          "name": "cpmmExt",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  112,
                  109,
                  109,
                  95,
                  101,
                  120,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "bin"
              }
            ]
          }
        },
        {
          "name": "lpMint",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  108,
                  112,
                  95,
                  109,
                  105,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "bin"
              }
            ]
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "userLpAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "lpMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "userTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "userHubTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "binTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "bin"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "hubVaultTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": [
        {
          "name": "lpTokenAmount",
          "type": "u64"
        },
        {
          "name": "minTokenXOut",
          "type": "u64"
        },
        {
          "name": "minHubTokenOut",
          "type": "u64"
        }
      ]
    },
    {
      "name": "setBinStatus",
      "discriminator": [
        162,
        86,
        62,
        249,
        118,
        112,
        19,
        147
      ],
      "accounts": [
        {
          "name": "hub",
          "docs": [
            "The hub this bin belongs to."
          ],
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "bin",
          "docs": [
            "The bin whose status will be changed."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  105,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              },
              {
                "kind": "arg",
                "path": "index"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "index",
          "type": "i64"
        },
        {
          "name": "newStatus",
          "type": "u8"
        }
      ]
    },
    {
      "name": "setHubConfig",
      "discriminator": [
        30,
        52,
        190,
        4,
        234,
        149,
        51,
        205
      ],
      "accounts": [
        {
          "name": "hub",
          "docs": [
            "The hub to update (writable, seeds-verified)."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true
        }
      ],
      "args": [
        {
          "name": "newTMax",
          "type": {
            "option": "u8"
          }
        },
        {
          "name": "newKMax",
          "type": {
            "option": "u8"
          }
        },
        {
          "name": "newThetaLow",
          "type": {
            "option": "u16"
          }
        },
        {
          "name": "newThetaHigh",
          "type": {
            "option": "u16"
          }
        },
        {
          "name": "newRhoTarget",
          "type": {
            "option": "u16"
          }
        },
        {
          "name": "newThresholdTau",
          "type": {
            "option": "u16"
          }
        },
        {
          "name": "newBinStepBps",
          "type": {
            "option": "u16"
          }
        },
        {
          "name": "newProtocolYieldBps",
          "type": {
            "option": "u16"
          }
        }
      ]
    },
    {
      "name": "setPaused",
      "discriminator": [
        91,
        60,
        125,
        192,
        176,
        225,
        166,
        218
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          }
        },
        {
          "name": "authority",
          "signer": true
        }
      ],
      "args": [
        {
          "name": "paused",
          "type": "bool"
        }
      ]
    },
    {
      "name": "stakeCreateBucket",
      "discriminator": [
        85,
        72,
        31,
        227,
        20,
        85,
        4,
        85
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda",
            "vault"
          ]
        },
        {
          "name": "keeper",
          "writable": true,
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "keeper"
              }
            ]
          }
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  97,
                  116,
                  105,
                  118,
                  101,
                  95,
                  115,
                  116,
                  97,
                  107,
                  101,
                  95,
                  121,
                  105,
                  101,
                  108,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              }
            ]
          }
        },
        {
          "name": "bucket",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  97,
                  116,
                  105,
                  118,
                  101,
                  95,
                  115,
                  116,
                  97,
                  107,
                  101,
                  95,
                  98,
                  117,
                  99,
                  107,
                  101,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "account",
                "path": "vault.next_bucket_index",
                "account": "nativeStakeYieldVault"
              }
            ]
          }
        },
        {
          "name": "stakeAccount",
          "docs": [
            "PDA derivation enforced by `invoke_signed` signer seeds, owner asserted",
            "to be Stake Program before initialization."
          ],
          "writable": true
        },
        {
          "name": "validatorVote",
          "docs": [
            "is checked in handler; stake program will fail if it is not a real",
            "vote account."
          ]
        },
        {
          "name": "hubVaultTokenAta",
          "writable": true
        },
        {
          "name": "transientWsolAta",
          "docs": [
            "Transient wSOL ATA owned by vault PDA — funded with `bucket_size` wSOL,",
            "then closed to redirect lamports into the stake account."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "mint",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        },
        {
          "name": "clock",
          "address": "SysvarC1ock11111111111111111111111111111111"
        },
        {
          "name": "stakeHistory"
        },
        {
          "name": "stakeConfig",
          "address": "StakeConfig11111111111111111111111111111111"
        },
        {
          "name": "stakeProgram",
          "address": "Stake11111111111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "stakeDeactivateBucket",
      "discriminator": [
        44,
        213,
        55,
        168,
        123,
        192,
        169,
        23
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda",
            "vault"
          ]
        },
        {
          "name": "keeper",
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "keeper"
              }
            ]
          }
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  97,
                  116,
                  105,
                  118,
                  101,
                  95,
                  115,
                  116,
                  97,
                  107,
                  101,
                  95,
                  121,
                  105,
                  101,
                  108,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              }
            ]
          },
          "relations": [
            "bucket"
          ]
        },
        {
          "name": "bucket",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  97,
                  116,
                  105,
                  118,
                  101,
                  95,
                  115,
                  116,
                  97,
                  107,
                  101,
                  95,
                  98,
                  117,
                  99,
                  107,
                  101,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "arg",
                "path": "bucketIndex"
              }
            ]
          }
        },
        {
          "name": "stakeAccount",
          "writable": true
        },
        {
          "name": "clock",
          "address": "SysvarC1ock11111111111111111111111111111111"
        },
        {
          "name": "stakeProgram",
          "address": "Stake11111111111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "bucketIndex",
          "type": "u32"
        }
      ]
    },
    {
      "name": "stakeWithdrawBucket",
      "discriminator": [
        197,
        111,
        104,
        100,
        241,
        112,
        224,
        103
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda",
            "vault"
          ]
        },
        {
          "name": "keeper",
          "writable": true,
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "keeper"
              }
            ]
          }
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  97,
                  116,
                  105,
                  118,
                  101,
                  95,
                  115,
                  116,
                  97,
                  107,
                  101,
                  95,
                  121,
                  105,
                  101,
                  108,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              }
            ]
          },
          "relations": [
            "bucket"
          ]
        },
        {
          "name": "bucket",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  97,
                  116,
                  105,
                  118,
                  101,
                  95,
                  115,
                  116,
                  97,
                  107,
                  101,
                  95,
                  98,
                  117,
                  99,
                  107,
                  101,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "arg",
                "path": "bucketIndex"
              }
            ]
          }
        },
        {
          "name": "stakeAccount",
          "writable": true
        },
        {
          "name": "hubVaultTokenAta",
          "writable": true
        },
        {
          "name": "transientWsolAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "vault"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "mint",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "clock",
          "address": "SysvarC1ock11111111111111111111111111111111"
        },
        {
          "name": "stakeHistory"
        },
        {
          "name": "stakeProgram",
          "address": "Stake11111111111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "bucketIndex",
          "type": "u32"
        }
      ]
    },
    {
      "name": "swapInBin",
      "discriminator": [
        186,
        56,
        113,
        255,
        67,
        94,
        178,
        35
      ],
      "accounts": [
        {
          "name": "hub",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "bin"
          ]
        },
        {
          "name": "tokenXMint"
        },
        {
          "name": "hubTokenMint"
        },
        {
          "name": "bin",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  105,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              },
              {
                "kind": "account",
                "path": "bin.index",
                "account": "binAccount"
              }
            ]
          }
        },
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "userTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "userHubTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "user"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "binTokenXAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "bin"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "tokenXMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "hubVaultTokenAta",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "const",
                "value": [
                  6,
                  221,
                  246,
                  225,
                  215,
                  101,
                  161,
                  147,
                  217,
                  203,
                  225,
                  70,
                  206,
                  235,
                  121,
                  172,
                  28,
                  180,
                  133,
                  237,
                  95,
                  91,
                  55,
                  145,
                  58,
                  140,
                  245,
                  133,
                  126,
                  255,
                  0,
                  169
                ]
              },
              {
                "kind": "account",
                "path": "hubTokenMint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        }
      ],
      "args": [
        {
          "name": "amountIn",
          "type": "u64"
        },
        {
          "name": "side",
          "type": "u8"
        },
        {
          "name": "minAmountOut",
          "type": "u64"
        },
        {
          "name": "deadlineSlot",
          "type": "u64"
        }
      ]
    },
    {
      "name": "syncKaminoVaultBalance",
      "discriminator": [
        176,
        167,
        223,
        79,
        69,
        25,
        224,
        212
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda"
          ]
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "mint",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "authority"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "newBalance",
          "type": "u64"
        }
      ]
    },
    {
      "name": "syncMarginfiVaultBalance",
      "discriminator": [
        103,
        63,
        13,
        69,
        96,
        133,
        187,
        114
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda"
          ]
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "mint",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "authority"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "newBalance",
          "type": "u64"
        }
      ]
    },
    {
      "name": "syncMarinadeVaultBalance",
      "discriminator": [
        111,
        146,
        233,
        201,
        145,
        243,
        115,
        184
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda"
          ]
        },
        {
          "name": "vault",
          "writable": true
        },
        {
          "name": "mint",
          "relations": [
            "vault"
          ]
        },
        {
          "name": "authority",
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "authority"
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "newBalance",
          "type": "u64"
        }
      ]
    },
    {
      "name": "syncNativeStake",
      "discriminator": [
        198,
        227,
        220,
        125,
        163,
        137,
        83,
        28
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda",
            "vault"
          ]
        },
        {
          "name": "keeper",
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "keeper"
              }
            ]
          }
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  97,
                  116,
                  105,
                  118,
                  101,
                  95,
                  115,
                  116,
                  97,
                  107,
                  101,
                  95,
                  121,
                  105,
                  101,
                  108,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "yieldDeposit",
      "discriminator": [
        197,
        128,
        119,
        222,
        188,
        102,
        165,
        63
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda"
          ]
        },
        {
          "name": "keeper",
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "keeper"
              }
            ]
          }
        },
        {
          "name": "yieldProgram"
        },
        {
          "name": "vault",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "yieldWithdraw",
      "discriminator": [
        225,
        135,
        226,
        199,
        89,
        96,
        95,
        196
      ],
      "accounts": [
        {
          "name": "hub",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  117,
                  98
                ]
              },
              {
                "kind": "account",
                "path": "hub.mint",
                "account": "hubAccount"
              }
            ]
          },
          "relations": [
            "keeperPda"
          ]
        },
        {
          "name": "keeper",
          "signer": true
        },
        {
          "name": "keeperPda",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  107,
                  101,
                  101,
                  112,
                  101,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "hub"
              },
              {
                "kind": "account",
                "path": "keeper"
              }
            ]
          }
        },
        {
          "name": "yieldProgram"
        },
        {
          "name": "vault",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "binAccount",
      "discriminator": [
        114,
        242,
        56,
        180,
        124,
        42,
        227,
        103
      ]
    },
    {
      "name": "cpmmExtension",
      "discriminator": [
        5,
        237,
        55,
        17,
        149,
        170,
        191,
        179
      ]
    },
    {
      "name": "hubAccount",
      "discriminator": [
        223,
        155,
        196,
        93,
        159,
        70,
        11,
        255
      ]
    },
    {
      "name": "kaminoYieldVault",
      "discriminator": [
        228,
        155,
        105,
        214,
        33,
        117,
        60,
        52
      ]
    },
    {
      "name": "keeper",
      "discriminator": [
        127,
        221,
        194,
        46,
        120,
        73,
        144,
        77
      ]
    },
    {
      "name": "marginfiYieldVault",
      "discriminator": [
        77,
        206,
        65,
        180,
        45,
        173,
        251,
        241
      ]
    },
    {
      "name": "marinadeYieldVault",
      "discriminator": [
        82,
        172,
        126,
        50,
        21,
        160,
        20,
        156
      ]
    },
    {
      "name": "nativeStakeBucket",
      "discriminator": [
        37,
        84,
        65,
        47,
        183,
        11,
        149,
        13
      ]
    },
    {
      "name": "nativeStakeYieldVault",
      "discriminator": [
        23,
        55,
        79,
        195,
        178,
        44,
        100,
        0
      ]
    },
    {
      "name": "position",
      "discriminator": [
        170,
        188,
        143,
        228,
        122,
        64,
        247,
        208
      ]
    },
    {
      "name": "volumeTracker",
      "discriminator": [
        71,
        18,
        111,
        70,
        73,
        118,
        246,
        93
      ]
    }
  ],
  "events": [
    {
      "name": "addLiquidityEvent",
      "discriminator": [
        27,
        178,
        153,
        186,
        47,
        196,
        140,
        45
      ]
    },
    {
      "name": "adminAccepted",
      "discriminator": [
        174,
        12,
        76,
        139,
        158,
        99,
        110,
        254
      ]
    },
    {
      "name": "adminEvent",
      "discriminator": [
        36,
        79,
        213,
        239,
        53,
        35,
        115,
        187
      ]
    },
    {
      "name": "adminProposed",
      "discriminator": [
        129,
        249,
        226,
        227,
        199,
        82,
        110,
        243
      ]
    },
    {
      "name": "cpmmAddLiquidityEvent",
      "discriminator": [
        42,
        121,
        116,
        183,
        162,
        218,
        7,
        133
      ]
    },
    {
      "name": "cpmmBinInitEvent",
      "discriminator": [
        235,
        47,
        111,
        193,
        74,
        106,
        160,
        204
      ]
    },
    {
      "name": "cpmmRemoveLiquidityEvent",
      "discriminator": [
        60,
        10,
        4,
        139,
        107,
        103,
        6,
        74
      ]
    },
    {
      "name": "crossBinSwapEvent",
      "discriminator": [
        221,
        77,
        128,
        143,
        76,
        245,
        86,
        6
      ]
    },
    {
      "name": "dlmmBinInitEvent",
      "discriminator": [
        29,
        20,
        51,
        121,
        14,
        30,
        136,
        165
      ]
    },
    {
      "name": "dlmmSwapEvent",
      "discriminator": [
        67,
        37,
        202,
        66,
        51,
        238,
        87,
        76
      ]
    },
    {
      "name": "kaminoYieldVaultClosed",
      "discriminator": [
        179,
        69,
        21,
        235,
        245,
        55,
        197,
        133
      ]
    },
    {
      "name": "kaminoYieldVaultRegistered",
      "discriminator": [
        230,
        230,
        21,
        163,
        234,
        3,
        75,
        39
      ]
    },
    {
      "name": "keeperAdded",
      "discriminator": [
        84,
        131,
        195,
        226,
        230,
        178,
        243,
        209
      ]
    },
    {
      "name": "keeperRemoved",
      "discriminator": [
        121,
        177,
        200,
        195,
        205,
        188,
        62,
        128
      ]
    },
    {
      "name": "marginfiYieldVaultClosed",
      "discriminator": [
        236,
        4,
        52,
        137,
        21,
        71,
        46,
        44
      ]
    },
    {
      "name": "marginfiYieldVaultRegistered",
      "discriminator": [
        249,
        185,
        249,
        104,
        102,
        98,
        204,
        115
      ]
    },
    {
      "name": "marinadeYieldVaultClosed",
      "discriminator": [
        21,
        106,
        158,
        119,
        180,
        154,
        100,
        140
      ]
    },
    {
      "name": "marinadeYieldVaultRegistered",
      "discriminator": [
        194,
        243,
        84,
        118,
        111,
        248,
        31,
        248
      ]
    },
    {
      "name": "nativeStakeBucketCreated",
      "discriminator": [
        50,
        164,
        252,
        76,
        46,
        174,
        36,
        221
      ]
    },
    {
      "name": "nativeStakeBucketDeactivated",
      "discriminator": [
        59,
        18,
        93,
        211,
        129,
        237,
        238,
        17
      ]
    },
    {
      "name": "nativeStakeBucketWithdrawn",
      "discriminator": [
        173,
        179,
        165,
        69,
        65,
        150,
        249,
        190
      ]
    },
    {
      "name": "nativeStakeVaultClosed",
      "discriminator": [
        142,
        222,
        220,
        171,
        129,
        84,
        101,
        234
      ]
    },
    {
      "name": "nativeStakeVaultRegistered",
      "discriminator": [
        245,
        240,
        113,
        20,
        47,
        51,
        2,
        89
      ]
    },
    {
      "name": "nativeStakeVaultSynced",
      "discriminator": [
        27,
        112,
        109,
        166,
        39,
        218,
        110,
        244
      ]
    },
    {
      "name": "polpWithdrawEvent",
      "discriminator": [
        215,
        26,
        89,
        8,
        80,
        70,
        44,
        219
      ]
    },
    {
      "name": "rebalanceEvent",
      "discriminator": [
        120,
        27,
        117,
        235,
        104,
        42,
        132,
        75
      ]
    },
    {
      "name": "removeLiquidityEvent",
      "discriminator": [
        141,
        199,
        182,
        123,
        159,
        94,
        215,
        102
      ]
    },
    {
      "name": "setBinStatusEvent",
      "discriminator": [
        71,
        76,
        199,
        19,
        229,
        79,
        99,
        231
      ]
    },
    {
      "name": "yieldClaimedExternalEvent",
      "discriminator": [
        135,
        166,
        8,
        127,
        14,
        94,
        191,
        35
      ]
    },
    {
      "name": "yieldDepositEvent",
      "discriminator": [
        151,
        118,
        88,
        43,
        49,
        211,
        185,
        82
      ]
    },
    {
      "name": "yieldWithdrawEvent",
      "discriminator": [
        214,
        63,
        105,
        84,
        149,
        135,
        199,
        126
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "insufficientLiquidity",
      "msg": "Insufficient liquidity in bin"
    },
    {
      "code": 6001,
      "name": "binIndexOutOfRange",
      "msg": "Bin index out of range"
    },
    {
      "code": 6002,
      "name": "slippageExceeded",
      "msg": "Slippage exceeded"
    },
    {
      "code": 6003,
      "name": "invariantViolation",
      "msg": "Hub invariant violation: vault + idle != total claims"
    },
    {
      "code": 6004,
      "name": "arithmeticOverflow",
      "msg": "Arithmetic overflow"
    },
    {
      "code": 6005,
      "name": "invalidInstruction",
      "msg": "Invalid instruction"
    },
    {
      "code": 6006,
      "name": "unauthorized",
      "msg": "unauthorized"
    },
    {
      "code": 6007,
      "name": "invalidAdmin",
      "msg": "Invalid admin pubkey (cannot be default/zero)"
    },
    {
      "code": 6008,
      "name": "noPendingAdmin",
      "msg": "No pending admin proposal exists"
    },
    {
      "code": 6009,
      "name": "keeperNotWhitelisted",
      "msg": "Keeper not whitelisted for this hub"
    },
    {
      "code": 6010,
      "name": "insufficientYield",
      "msg": "Insufficient yield available — would drain principal_deposited"
    },
    {
      "code": 6011,
      "name": "invalidSlotHash",
      "msg": "Invalid slot hash data"
    },
    {
      "code": 6012,
      "name": "settleConditionNotMet",
      "msg": "Settle condition not met"
    },
    {
      "code": 6013,
      "name": "hubNotInitialized",
      "msg": "Hub not initialized"
    },
    {
      "code": 6014,
      "name": "rebalanceConditionNotMet",
      "msg": "Rebalance condition not met"
    },
    {
      "code": 6015,
      "name": "invalidYieldProgram",
      "msg": "Invalid yield program ID supplied for adapter"
    },
    {
      "code": 6016,
      "name": "unsupportedYieldProtocol",
      "msg": "Unsupported yield protocol"
    },
    {
      "code": 6017,
      "name": "yieldVaultStillActive",
      "msg": "Yield vault is still active; deactivate before closing"
    },
    {
      "code": 6018,
      "name": "yieldVaultInactive",
      "msg": "Yield vault is not active"
    },
    {
      "code": 6019,
      "name": "invalidYieldRegistry",
      "msg": "Invalid yield vault registry — seed or owner mismatch"
    },
    {
      "code": 6020,
      "name": "invalidConfigValue",
      "msg": "Invalid configuration value"
    },
    {
      "code": 6021,
      "name": "withdrawNotYetUnlocked",
      "msg": "IOU withdraw not yet unlocked — try after unlock_slot"
    },
    {
      "code": 6022,
      "name": "withdrawAlreadyClaimed",
      "msg": "IOU withdraw already claimed"
    },
    {
      "code": 6023,
      "name": "hubPaused",
      "msg": "Hub is paused — user-facing instructions disabled"
    },
    {
      "code": 6024,
      "name": "firstDepositTooSmall",
      "msg": "First deposit must be at least MINIMUM_LIQUIDITY"
    },
    {
      "code": 6025,
      "name": "invalidProtocolAccountData",
      "msg": "Invalid protocol account data — layout drift or wrong account passed"
    },
    {
      "code": 6026,
      "name": "binDriftSafetyTriggered",
      "msg": "Bin price drift safety check failed"
    },
    {
      "code": 6027,
      "name": "insufficientPolpBalance",
      "msg": "Insufficient POLP balance for requested withdraw"
    },
    {
      "code": 6028,
      "name": "invalidYieldAccountOwner",
      "msg": "Yield CPI account has unexpected owner"
    },
    {
      "code": 6029,
      "name": "invalidYieldAccountKey",
      "msg": "Yield CPI account key does not match registered vault"
    },
    {
      "code": 6030,
      "name": "invalidCurveType",
      "msg": "Invalid curve type — must be ConstantPrice (0) or ConstantProduct (1)"
    },
    {
      "code": 6031,
      "name": "binPaused",
      "msg": "Bin is paused or settling — swap not allowed"
    },
    {
      "code": 6032,
      "name": "crossBinHubMismatch",
      "msg": "Cross-bin swap requires both bins to share the same hub"
    },
    {
      "code": 6033,
      "name": "positionAlreadyClosed",
      "msg": "Position has zero liquidity — cannot remove or fully closed"
    },
    {
      "code": 6034,
      "name": "feeBpsOutOfRange",
      "msg": "fee_bps out of allowed range [MIN_FEE_BPS, MAX_FEE_BPS]"
    },
    {
      "code": 6035,
      "name": "txTooOld",
      "msg": "Transaction deadline_slot exceeded — submit again with fresh slot"
    },
    {
      "code": 6036,
      "name": "initLpAmountTooLess",
      "msg": "CPMM init: sqrt(amount_x * amount_hub) <= MIN_LIQUIDITY"
    },
    {
      "code": 6037,
      "name": "lpMintMismatch",
      "msg": "CPMM: provided lp_mint key mismatch derived PDA"
    },
    {
      "code": 6038,
      "name": "lpSupplyMismatch",
      "msg": "CPMM: lp_supply ledger mismatch SPL Token mint supply"
    },
    {
      "code": 6039,
      "name": "invalidBucketSize",
      "msg": "Invalid bucket size — must be in [MIN_BUCKET_SIZE, MAX_BUCKET_SIZE] lamports"
    },
    {
      "code": 6040,
      "name": "vaultHasActiveBuckets",
      "msg": "Vault has active or deactivating buckets — drain first"
    },
    {
      "code": 6041,
      "name": "validatorMismatch",
      "msg": "Validator vote account does not match registered vault"
    },
    {
      "code": 6042,
      "name": "bucketNotActive",
      "msg": "Bucket is not in the Active state"
    },
    {
      "code": 6043,
      "name": "bucketNotDeactivating",
      "msg": "Bucket is not in the Deactivating state"
    },
    {
      "code": 6044,
      "name": "deactivationEpochNotPassed",
      "msg": "Deactivation epoch has not yet passed"
    },
    {
      "code": 6045,
      "name": "stakeAccountCountMismatch",
      "msg": "Stake account count does not match active+deactivating buckets"
    },
    {
      "code": 6046,
      "name": "invalidStakeAccount",
      "msg": "Stake account has unexpected owner — not the Stake Program"
    }
  ],
  "types": [
    {
      "name": "addLiquidityEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bin",
            "type": "pubkey"
          },
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "amountX",
            "type": "u64"
          },
          {
            "name": "amountHub",
            "type": "u64"
          },
          {
            "name": "liquidityShareAdded",
            "type": "u128"
          },
          {
            "name": "tokenXBalanceAfter",
            "type": "u64"
          },
          {
            "name": "hubTokenBalanceAfter",
            "type": "u64"
          },
          {
            "name": "totalLiquidityAfter",
            "type": "u128"
          }
        ]
      }
    },
    {
      "name": "adminAccepted",
      "docs": [
        "Emitted when pending admin accepts the role (Stage 15, step 2 of 2)."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "oldAdmin",
            "type": "pubkey"
          },
          {
            "name": "newAdmin",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "adminEvent",
      "docs": [
        "Emitted when a hub is initialized via `initialize`."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "docs": [
              "The hub account's pubkey."
            ],
            "type": "pubkey"
          },
          {
            "name": "mint",
            "docs": [
              "The mint associated with this hub."
            ],
            "type": "pubkey"
          },
          {
            "name": "binStepBps",
            "docs": [
              "The bin step in basis points."
            ],
            "type": "u16"
          },
          {
            "name": "tMax",
            "docs": [
              "The maximum time horizon parameter."
            ],
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "adminProposed",
      "docs": [
        "Emitted when current admin proposes a new admin (Stage 15, step 1 of 2)."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "pendingAdmin",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "binAccount",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "tokenXMint",
            "type": "pubkey"
          },
          {
            "name": "index",
            "docs": [
              "Pricing index — Meteora-style signed; negative ⇒ price below `p0` base."
            ],
            "type": "i64"
          },
          {
            "name": "curveType",
            "docs": [
              "0 = ConstantPrice (Meteora-like, fixed P per bin).",
              "1 = ConstantProduct (Uniswap x·y=k, derived from balances)."
            ],
            "type": "u8"
          },
          {
            "name": "feeBps",
            "docs": [
              "Per-bin fee in basis points (10 = 0.1%, 30 = 0.3%)."
            ],
            "type": "u16"
          },
          {
            "name": "baseStepBps",
            "docs": [
              "Per-bin geometric step (informational — admin-set at init)."
            ],
            "type": "u16"
          },
          {
            "name": "price",
            "docs": [
              "ConstantPrice: cached fixed P (9 decimals). ConstantProduct: ignored."
            ],
            "type": "u64"
          },
          {
            "name": "hubTokenBalance",
            "docs": [
              "Hub_token claim ledger entry against shared `hub_vault_token_ata`.",
              "Sum across all bins of a hub (+ fees pool + idle yielding) ≤ hub_vault.amount."
            ],
            "type": "u64"
          },
          {
            "name": "totalLiquidity",
            "docs": [
              "Σ position.liquidity_share across positions in this bin."
            ],
            "type": "u128"
          },
          {
            "name": "status",
            "docs": [
              "0 = Active, 1 = Draining, 2 = Settling."
            ],
            "type": "u8"
          },
          {
            "name": "padding",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          }
        ]
      }
    },
    {
      "name": "cpmmAddLiquidityEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bin",
            "type": "pubkey"
          },
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "lpTokenAmount",
            "type": "u64"
          },
          {
            "name": "amountXIn",
            "type": "u64"
          },
          {
            "name": "amountHubIn",
            "type": "u64"
          },
          {
            "name": "lpSupplyAfter",
            "type": "u128"
          }
        ]
      }
    },
    {
      "name": "cpmmBinInitEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bin",
            "type": "pubkey"
          },
          {
            "name": "lpMint",
            "type": "pubkey"
          },
          {
            "name": "creator",
            "type": "pubkey"
          },
          {
            "name": "amountXInit",
            "type": "u64"
          },
          {
            "name": "amountHubInit",
            "type": "u64"
          },
          {
            "name": "liquidityMinted",
            "type": "u64"
          },
          {
            "name": "k",
            "type": "u128"
          }
        ]
      }
    },
    {
      "name": "cpmmExtension",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "bin",
            "type": "pubkey"
          },
          {
            "name": "lpMint",
            "type": "pubkey"
          },
          {
            "name": "lpSupply",
            "type": "u128"
          },
          {
            "name": "padding",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          }
        ]
      }
    },
    {
      "name": "cpmmRemoveLiquidityEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bin",
            "type": "pubkey"
          },
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "lpTokenAmount",
            "type": "u64"
          },
          {
            "name": "amountXOut",
            "type": "u64"
          },
          {
            "name": "amountHubOut",
            "type": "u64"
          },
          {
            "name": "lpSupplyAfter",
            "type": "u128"
          }
        ]
      }
    },
    {
      "name": "crossBinSwapEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "binA",
            "type": "pubkey"
          },
          {
            "name": "binB",
            "type": "pubkey"
          },
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "amountIn",
            "type": "u64"
          },
          {
            "name": "amountOut",
            "type": "u64"
          },
          {
            "name": "hubEquivalent",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "dlmmBinInitEvent",
      "docs": [
        "Emitted when admin initializes a DLMM bin (Stage 14)."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "tokenXMint",
            "type": "pubkey"
          },
          {
            "name": "bin",
            "type": "pubkey"
          },
          {
            "name": "index",
            "type": "i64"
          },
          {
            "name": "curveType",
            "type": "u8"
          },
          {
            "name": "feeBps",
            "type": "u16"
          },
          {
            "name": "baseStepBps",
            "type": "u16"
          },
          {
            "name": "price",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "dlmmSwapEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bin",
            "type": "pubkey"
          },
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "side",
            "docs": [
              "0 = token_x → hub_token, 1 = hub_token → token_x"
            ],
            "type": "u8"
          },
          {
            "name": "amountIn",
            "type": "u64"
          },
          {
            "name": "amountOut",
            "type": "u64"
          },
          {
            "name": "tokenXBalanceAfter",
            "type": "u64"
          },
          {
            "name": "hubTokenBalanceAfter",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "hubAccount",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "pendingAdmin",
            "type": "pubkey"
          },
          {
            "name": "vaultBalance",
            "type": "u64"
          },
          {
            "name": "idleBalance",
            "type": "u64"
          },
          {
            "name": "binCount",
            "type": "u64"
          },
          {
            "name": "binStepBps",
            "type": "u16"
          },
          {
            "name": "tMax",
            "type": "u8"
          },
          {
            "name": "kMax",
            "type": "u8"
          },
          {
            "name": "thetaLow",
            "type": "u16"
          },
          {
            "name": "thetaHigh",
            "type": "u16"
          },
          {
            "name": "rhoTarget",
            "type": "u16"
          },
          {
            "name": "thresholdTau",
            "type": "u16"
          },
          {
            "name": "lastRebalanceSlot",
            "type": "u64"
          },
          {
            "name": "initialized",
            "type": "u8"
          },
          {
            "name": "paused",
            "type": "u8"
          },
          {
            "name": "protocolYieldBps",
            "type": "u16"
          },
          {
            "name": "protocolPoolBalance",
            "type": "u64"
          },
          {
            "name": "padding",
            "type": {
              "array": [
                "u8",
                61
              ]
            }
          }
        ]
      }
    },
    {
      "name": "kaminoYieldVault",
      "docs": [
        "Per-(mint, vault_index) registry entry for a Kamino Lend reserve.",
        "",
        "PDA: `[\"kamino_yield\", mint, &[vault_index]]`."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "mint",
            "docs": [
              "SPL token mint accepted by this reserve."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Disambiguator within `(kamino_yield, mint)`."
            ],
            "type": "u8"
          },
          {
            "name": "bump",
            "docs": [
              "PDA bump, stored at init."
            ],
            "type": "u8"
          },
          {
            "name": "isActive",
            "docs": [
              "`false` blocks new deposits."
            ],
            "type": "bool"
          },
          {
            "name": "vaultBalance",
            "docs": [
              "Current balance deposited in this yield vault (principal + accrued yield)."
            ],
            "type": "u64"
          },
          {
            "name": "principalDeposited",
            "docs": [
              "Stage 16: principal deposited (sum of yield_deposit minus yield_withdraw).",
              "Invariant: `vault_balance >= principal_deposited` ensures principal is",
              "always recoverable. Yield (nadwyżka) = `vault_balance - principal_deposited`."
            ],
            "type": "u64"
          },
          {
            "name": "lendingMarket",
            "docs": [
              "Kamino lending market account (parent of all reserves)."
            ],
            "type": "pubkey"
          },
          {
            "name": "reserve",
            "docs": [
              "Kamino reserve account for this mint."
            ],
            "type": "pubkey"
          },
          {
            "name": "createdAt",
            "docs": [
              "Unix timestamp of registration."
            ],
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "kaminoYieldVaultClosed",
      "docs": [
        "Emitted when a `KaminoYieldVault` is closed."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "docs": [
              "Authority who closed the vault."
            ],
            "type": "pubkey"
          },
          {
            "name": "mint",
            "docs": [
              "Underlying token mint."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Disambiguator within `(kamino, mint)`."
            ],
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "kaminoYieldVaultRegistered",
      "docs": [
        "Emitted when a `KaminoYieldVault` is registered."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "docs": [
              "Authority who registered the vault."
            ],
            "type": "pubkey"
          },
          {
            "name": "mint",
            "docs": [
              "Underlying token mint."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Disambiguator within `(kamino, mint)`."
            ],
            "type": "u8"
          },
          {
            "name": "lendingMarket",
            "docs": [
              "Kamino lending market account."
            ],
            "type": "pubkey"
          },
          {
            "name": "reserve",
            "docs": [
              "Kamino reserve account."
            ],
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "keeper",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "keeperAdded",
      "docs": [
        "Emitted when admin whitelists a new keeper (Stage 15)."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "keeperAuthority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "keeperRemoved",
      "docs": [
        "Emitted when admin removes a keeper from the whitelist (Stage 15)."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "keeperAuthority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "marginfiYieldVault",
      "docs": [
        "Per-(mint, vault_index) registry entry for a MarginFi lending bank.",
        "",
        "PDA: `[\"marginfi_yield\", mint, &[vault_index]]`."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "mint",
            "docs": [
              "SPL token mint accepted by this bank."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Disambiguator within `(marginfi_yield, mint)`."
            ],
            "type": "u8"
          },
          {
            "name": "bump",
            "docs": [
              "PDA bump, stored at init."
            ],
            "type": "u8"
          },
          {
            "name": "isActive",
            "docs": [
              "`false` blocks new deposits."
            ],
            "type": "bool"
          },
          {
            "name": "vaultBalance",
            "docs": [
              "Current balance deposited in this yield vault (principal + accrued yield)."
            ],
            "type": "u64"
          },
          {
            "name": "principalDeposited",
            "docs": [
              "Stage 16: principal deposited (sum of yield_deposit minus yield_withdraw).",
              "Invariant: `vault_balance >= principal_deposited`."
            ],
            "type": "u64"
          },
          {
            "name": "group",
            "docs": [
              "MarginFi group account (parent of all banks)."
            ],
            "type": "pubkey"
          },
          {
            "name": "bank",
            "docs": [
              "MarginFi bank account for this mint."
            ],
            "type": "pubkey"
          },
          {
            "name": "createdAt",
            "docs": [
              "Unix timestamp of registration."
            ],
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "marginfiYieldVaultClosed",
      "docs": [
        "Emitted when a `MarginfiYieldVault` is closed."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "docs": [
              "Authority who closed the vault."
            ],
            "type": "pubkey"
          },
          {
            "name": "mint",
            "docs": [
              "Underlying token mint."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Disambiguator within `(marginfi, mint)`."
            ],
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "marginfiYieldVaultRegistered",
      "docs": [
        "Emitted when a `MarginfiYieldVault` is registered."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "docs": [
              "Authority who registered the vault."
            ],
            "type": "pubkey"
          },
          {
            "name": "mint",
            "docs": [
              "Underlying token mint."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Disambiguator within `(marginfi, mint)`."
            ],
            "type": "u8"
          },
          {
            "name": "group",
            "docs": [
              "MarginFi group account."
            ],
            "type": "pubkey"
          },
          {
            "name": "bank",
            "docs": [
              "MarginFi bank account."
            ],
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "marinadeYieldVault",
      "docs": [
        "Per-(mint, vault_index) registry entry for Marinade Finance.",
        "",
        "PDA: `[\"marinade_yield\", mint, &[vault_index]]`."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "mint",
            "docs": [
              "SPL token mint accepted by this vault (mSOL)."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Disambiguator within `(marinade_yield, mint)`."
            ],
            "type": "u8"
          },
          {
            "name": "bump",
            "docs": [
              "PDA bump, stored at init."
            ],
            "type": "u8"
          },
          {
            "name": "isActive",
            "docs": [
              "`false` blocks new deposits."
            ],
            "type": "bool"
          },
          {
            "name": "vaultBalance",
            "docs": [
              "Current balance deposited in this yield vault (principal + accrued yield)."
            ],
            "type": "u64"
          },
          {
            "name": "principalDeposited",
            "docs": [
              "Stage 16: principal deposited (sum of yield_deposit minus yield_withdraw).",
              "Invariant: `vault_balance >= principal_deposited`."
            ],
            "type": "u64"
          },
          {
            "name": "marinadeState",
            "docs": [
              "Marinade state account."
            ],
            "type": "pubkey"
          },
          {
            "name": "reserve",
            "docs": [
              "Marinade SOL reserve account."
            ],
            "type": "pubkey"
          },
          {
            "name": "createdAt",
            "docs": [
              "Unix timestamp of registration."
            ],
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "marinadeYieldVaultClosed",
      "docs": [
        "Emitted when a `MarinadeYieldVault` is closed."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "docs": [
              "Authority who closed the vault."
            ],
            "type": "pubkey"
          },
          {
            "name": "mint",
            "docs": [
              "Underlying token mint."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Disambiguator within `(marinade, mint)`."
            ],
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "marinadeYieldVaultRegistered",
      "docs": [
        "Emitted when a `MarinadeYieldVault` is registered."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "authority",
            "docs": [
              "Authority who registered the vault."
            ],
            "type": "pubkey"
          },
          {
            "name": "mint",
            "docs": [
              "Underlying token mint (mSOL)."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Disambiguator within `(marinade, mint)`."
            ],
            "type": "u8"
          },
          {
            "name": "marinadeState",
            "docs": [
              "Marinade state account."
            ],
            "type": "pubkey"
          },
          {
            "name": "reserve",
            "docs": [
              "Marinade SOL reserve account."
            ],
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "nativeStakeBucket",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "bucketIndex",
            "type": "u32"
          },
          {
            "name": "stakeAccount",
            "type": "pubkey"
          },
          {
            "name": "stakeAccountBump",
            "type": "u8"
          },
          {
            "name": "initialLamports",
            "type": "u64"
          },
          {
            "name": "state",
            "type": "u8"
          },
          {
            "name": "deactivationEpoch",
            "type": "u64"
          },
          {
            "name": "createdAt",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "nativeStakeBucketCreated",
      "docs": [
        "Emitted when a keeper creates a new bucket (delegates `bucket_size` SOL)."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "bucketIndex",
            "type": "u32"
          },
          {
            "name": "stakeAccount",
            "type": "pubkey"
          },
          {
            "name": "validatorVote",
            "type": "pubkey"
          },
          {
            "name": "bucketSizeLamports",
            "type": "u64"
          },
          {
            "name": "vaultBalanceAfter",
            "type": "u64"
          },
          {
            "name": "principalDepositedAfter",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "nativeStakeBucketDeactivated",
      "docs": [
        "Emitted when a keeper marks a bucket for deactivation."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "bucketIndex",
            "type": "u32"
          },
          {
            "name": "stakeAccount",
            "type": "pubkey"
          },
          {
            "name": "deactivationEpoch",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "nativeStakeBucketWithdrawn",
      "docs": [
        "Emitted when a keeper withdraws a deactivated bucket back to wSOL."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "bucketIndex",
            "type": "u32"
          },
          {
            "name": "withdrawnLamports",
            "type": "u64"
          },
          {
            "name": "rewardsEarned",
            "type": "u64"
          },
          {
            "name": "vaultBalanceAfter",
            "type": "u64"
          },
          {
            "name": "principalDepositedAfter",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "nativeStakeVaultClosed",
      "docs": [
        "Emitted when a `NativeStakeYieldVault` is closed."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "nativeStakeVaultRegistered",
      "docs": [
        "Emitted when a `NativeStakeYieldVault` is registered."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "docs": [
              "Hub account."
            ],
            "type": "pubkey"
          },
          {
            "name": "authority",
            "docs": [
              "Authority who registered."
            ],
            "type": "pubkey"
          },
          {
            "name": "mint",
            "docs": [
              "Mint (wSOL)."
            ],
            "type": "pubkey"
          },
          {
            "name": "validatorVote",
            "docs": [
              "Validator vote account that all buckets delegate to."
            ],
            "type": "pubkey"
          },
          {
            "name": "bucketSizeLamports",
            "docs": [
              "Configured bucket size in lamports."
            ],
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "nativeStakeVaultSynced",
      "docs": [
        "Emitted by `sync_native_stake` after iterating bucket stake accounts."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "vault",
            "type": "pubkey"
          },
          {
            "name": "vaultBalanceAfter",
            "type": "u64"
          },
          {
            "name": "bucketCount",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "nativeStakeYieldVault",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "validatorVote",
            "type": "pubkey"
          },
          {
            "name": "bucketSizeLamports",
            "type": "u64"
          },
          {
            "name": "isActive",
            "type": "bool"
          },
          {
            "name": "vaultBalance",
            "type": "u64"
          },
          {
            "name": "principalDeposited",
            "type": "u64"
          },
          {
            "name": "nextBucketIndex",
            "type": "u32"
          },
          {
            "name": "activeBucketCount",
            "type": "u32"
          },
          {
            "name": "deactivatingBucketCount",
            "type": "u32"
          },
          {
            "name": "createdAt",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "polpWithdrawEvent",
      "docs": [
        "Emitted when admin withdraws from `protocol_pool_balance` (Stage 11.1, H6 fix)."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "destination",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "protocolPoolBalanceAfter",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "position",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "bin",
            "type": "pubkey"
          },
          {
            "name": "liquidityShare",
            "docs": [
              "Pro-rata share of `bin.total_liquidity`."
            ],
            "type": "u128"
          },
          {
            "name": "tokenXDeposited",
            "docs": [
              "Cumulative token_x deposited (informational; not decremented on withdraw)."
            ],
            "type": "u64"
          },
          {
            "name": "hubTokenDeposited",
            "docs": [
              "Cumulative hub_token deposited (informational)."
            ],
            "type": "u64"
          },
          {
            "name": "padding",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          }
        ]
      }
    },
    {
      "name": "rebalanceEvent",
      "docs": [
        "Emitted when a keeper triggers a rebalance via `keeper_rebalance`."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "docs": [
              "The hub account's pubkey."
            ],
            "type": "pubkey"
          },
          {
            "name": "keeper",
            "docs": [
              "The keeper who triggered the rebalance."
            ],
            "type": "pubkey"
          },
          {
            "name": "rho",
            "docs": [
              "The calculated rho value (vault / total in basis points)."
            ],
            "type": "u16"
          },
          {
            "name": "vaultBalanceAfter",
            "docs": [
              "The vault balance after the rebalance."
            ],
            "type": "u64"
          },
          {
            "name": "idleBalanceAfter",
            "docs": [
              "The idle balance after the rebalance."
            ],
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "removeLiquidityEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bin",
            "type": "pubkey"
          },
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "liquidityBurned",
            "type": "u128"
          },
          {
            "name": "tokenXOut",
            "type": "u64"
          },
          {
            "name": "hubTokenOut",
            "type": "u64"
          },
          {
            "name": "tokenXBalanceAfter",
            "type": "u64"
          },
          {
            "name": "hubTokenBalanceAfter",
            "type": "u64"
          },
          {
            "name": "totalLiquidityAfter",
            "type": "u128"
          }
        ]
      }
    },
    {
      "name": "setBinStatusEvent",
      "docs": [
        "Emitted when a bin's status is changed via `set_bin_status`."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "docs": [
              "The hub this bin belongs to."
            ],
            "type": "pubkey"
          },
          {
            "name": "bin",
            "docs": [
              "The bin account whose status changed."
            ],
            "type": "pubkey"
          },
          {
            "name": "oldStatus",
            "docs": [
              "The previous status (0=Active, 1=Draining, 2=Settling)."
            ],
            "type": "u8"
          },
          {
            "name": "newStatus",
            "docs": [
              "The new status."
            ],
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "volumeTracker",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "slotWindowStart",
            "type": "u64"
          },
          {
            "name": "cumulativeVolume",
            "type": "u64"
          },
          {
            "name": "slotCount",
            "type": "u64"
          },
          {
            "name": "padding",
            "type": {
              "array": [
                "u8",
                64
              ]
            }
          }
        ]
      }
    },
    {
      "name": "yieldClaimedExternalEvent",
      "docs": [
        "Stage 16: Emitted when keeper claims yield (nadwyżka) from a yield vault to external destination."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "type": "pubkey"
          },
          {
            "name": "keeper",
            "type": "pubkey"
          },
          {
            "name": "protocol",
            "type": "string"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "type": "u8"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "destination",
            "type": "pubkey"
          },
          {
            "name": "vaultBalanceAfter",
            "type": "u64"
          },
          {
            "name": "principalDeposited",
            "type": "u64"
          },
          {
            "name": "protocolPoolBalanceAfter",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "yieldDepositEvent",
      "docs": [
        "Emitted when a keeper deposits idle balance into a yield vault."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "docs": [
              "The hub account's pubkey."
            ],
            "type": "pubkey"
          },
          {
            "name": "keeper",
            "docs": [
              "The keeper who triggered the deposit."
            ],
            "type": "pubkey"
          },
          {
            "name": "protocol",
            "docs": [
              "The protocol name (e.g. \"kamino\", \"marginfi\")."
            ],
            "type": "string"
          },
          {
            "name": "mint",
            "docs": [
              "Underlying token mint."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Vault index within this protocol."
            ],
            "type": "u8"
          },
          {
            "name": "amount",
            "docs": [
              "Amount deposited."
            ],
            "type": "u64"
          },
          {
            "name": "vaultBalanceAfter",
            "docs": [
              "Vault balance after deposit."
            ],
            "type": "u64"
          },
          {
            "name": "idleBalanceAfter",
            "docs": [
              "Idle balance after deposit."
            ],
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "yieldWithdrawEvent",
      "docs": [
        "Emitted when a keeper withdraws from a yield vault back to idle."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hub",
            "docs": [
              "The hub account's pubkey."
            ],
            "type": "pubkey"
          },
          {
            "name": "keeper",
            "docs": [
              "The keeper who triggered the withdrawal."
            ],
            "type": "pubkey"
          },
          {
            "name": "protocol",
            "docs": [
              "The protocol name (e.g. \"kamino\", \"marginfi\")."
            ],
            "type": "string"
          },
          {
            "name": "mint",
            "docs": [
              "Underlying token mint."
            ],
            "type": "pubkey"
          },
          {
            "name": "vaultIndex",
            "docs": [
              "Vault index within this protocol."
            ],
            "type": "u8"
          },
          {
            "name": "amount",
            "docs": [
              "Amount withdrawn."
            ],
            "type": "u64"
          },
          {
            "name": "vaultBalanceAfter",
            "docs": [
              "Vault balance after withdrawal."
            ],
            "type": "u64"
          },
          {
            "name": "idleBalanceAfter",
            "docs": [
              "Idle balance after withdrawal."
            ],
            "type": "u64"
          }
        ]
      }
    }
  ],
  "constants": [
    {
      "name": "basisPointsDenom",
      "type": "u64",
      "value": "10000"
    },
    {
      "name": "binSeed",
      "type": "bytes",
      "value": "[98, 105, 110]"
    },
    {
      "name": "cpmmExtSeed",
      "docs": [
        "CPMM extension PDA seed: [CPMM_EXT_SEED, bin] → CpmmExtension",
        "(lp_mint + lp_supply tracking, separate from BinAccount layout)."
      ],
      "type": "bytes",
      "value": "[99, 112, 109, 109, 95, 101, 120, 116]"
    },
    {
      "name": "defaultBinCount",
      "type": "u64",
      "value": "640"
    },
    {
      "name": "defaultBinStepBps",
      "type": "u16",
      "value": "10"
    },
    {
      "name": "defaultBucketSizeLamports",
      "docs": [
        "Default bucket size: 100 SOL."
      ],
      "type": "u64",
      "value": "100000000000"
    },
    {
      "name": "defaultKMax",
      "type": "u8",
      "value": "5"
    },
    {
      "name": "defaultRhoTarget",
      "type": "u16",
      "value": "1000"
    },
    {
      "name": "defaultThetaHigh",
      "type": "u16",
      "value": "1500"
    },
    {
      "name": "defaultThetaLow",
      "type": "u16",
      "value": "500"
    },
    {
      "name": "defaultThresholdTau",
      "type": "u16",
      "value": "2000"
    },
    {
      "name": "defaultTMax",
      "type": "u8",
      "value": "32"
    },
    {
      "name": "hubSeed",
      "type": "bytes",
      "value": "[104, 117, 98]"
    },
    {
      "name": "kaminoYieldSeed",
      "type": "bytes",
      "value": "[107, 97, 109, 105, 110, 111, 95, 121, 105, 101, 108, 100]"
    },
    {
      "name": "keeperSeed",
      "type": "bytes",
      "value": "[107, 101, 101, 112, 101, 114]"
    },
    {
      "name": "lpMintSeed",
      "docs": [
        "Per-bin LP mint PDA seed: [LP_MINT_SEED, bin] → SPL Token mint.",
        "Authority = bin PDA (signs mint_to / burn)."
      ],
      "type": "bytes",
      "value": "[108, 112, 95, 109, 105, 110, 116]"
    },
    {
      "name": "marginfiYieldSeed",
      "type": "bytes",
      "value": "[109, 97, 114, 103, 105, 110, 102, 105, 95, 121, 105, 101, 108, 100]"
    },
    {
      "name": "marinadeYieldSeed",
      "type": "bytes",
      "value": "[109, 97, 114, 105, 110, 97, 100, 101, 95, 121, 105, 101, 108, 100]"
    },
    {
      "name": "maxBucketSizeLamports",
      "docs": [
        "Maximum bucket size sanity cap: 1_000_000 SOL."
      ],
      "type": "u64",
      "value": "1000000000000000"
    },
    {
      "name": "maxFeeBps",
      "docs": [
        "RAD-103: Maximum allowed bin fee (1000 bps = 10%). Sanity cap."
      ],
      "type": "u16",
      "value": "1000"
    },
    {
      "name": "minBucketSizeLamports",
      "docs": [
        "Minimum bucket size: 1 SOL (Solana stake program minimum delegation)."
      ],
      "type": "u64",
      "value": "1000000000"
    },
    {
      "name": "minFeeBps",
      "docs": [
        "RAD-103: Minimum allowed bin fee (1 bps = 0.01%). Below this, fee accounting",
        "collapses (apply_fee returns gross unchanged), enabling fee bypass."
      ],
      "type": "u16",
      "value": "1"
    },
    {
      "name": "minLiquidity",
      "docs": [
        "CPMM (curve_type=2): minimum LP locked (never minted), Raydium-faithful = 100",
        "(NIE Uniswap v2 1000). Sqrt(initial_x * initial_hub) musi przekroczyć tę",
        "wartość — defensive against inflation attack przez 1-wei mint."
      ],
      "type": "u64",
      "value": "100"
    },
    {
      "name": "nativeStakeAccountSeed",
      "type": "bytes",
      "value": "[110, 97, 116, 105, 118, 101, 95, 115, 116, 97, 107, 101, 95, 97, 99, 99, 111, 117, 110, 116]"
    },
    {
      "name": "nativeStakeBucketSeed",
      "type": "bytes",
      "value": "[110, 97, 116, 105, 118, 101, 95, 115, 116, 97, 107, 101, 95, 98, 117, 99, 107, 101, 116]"
    },
    {
      "name": "nativeStakeYieldSeed",
      "type": "bytes",
      "value": "[110, 97, 116, 105, 118, 101, 95, 115, 116, 97, 107, 101, 95, 121, 105, 101, 108, 100]"
    },
    {
      "name": "positionSeed",
      "type": "bytes",
      "value": "[112, 111, 115, 105, 116, 105, 111, 110]"
    },
    {
      "name": "pricePrecision",
      "type": "u64",
      "value": "1000000000"
    },
    {
      "name": "volumeSeed",
      "type": "bytes",
      "value": "[118, 111, 108, 117, 109, 101]"
    }
  ]
};
