# Reference tests 5.5

[فارسی](acceptance.md)

- T01 | One product with two models and different prices, selected from a direct link | Model, image, purchase limit, price and receipt agree. |

- T02 | Select an unavailable model or uncertain supply from a card, details or previous order | Alternative purchase routes are blocked. Inquiry remains distinct from confirmed sale. |

- T03 | Wrong or expired code, resend, login and return | Cart and form survive and merging does not duplicate quantities. |

- T04 | Price change or reduced quantity between cart and placement | Show the difference and a clear action. No change is finalized without customer awareness. |

- T05 | Multi-item cart, Persian digits in an address, invalid destination and fee change | Cost, timing and total are known before payment and invalid destinations are blocked. |

- T06 | Double submission and two customers competing for the last unit | One successful allocation with no duplicate order or partial reservation. |

- T07 | Interrupted return after payment, lookup and late response | The order number is traceable and a second payment stays blocked until resolution. |

- T08 | Definitive failure, next attempt, wrong amount and repeated success response | Record success only for the correct amount. No duplicate sale or final receipt. |

- T09 | Preparation, permitted address change, dispatch recording and delivery | Manager and customer see the same status and code. Forbidden actions are blocked after dispatch. |

- T10 | A customer acts on another person's order or operations staff act on price | Enforce permissions in UI and service. Keep private data confidential. |

- T11 | Cancellation, partial return and repeated result recording | Process only approved goods and amounts. No duplicate stock increase or refund. |

- T12 | Narrow screen, desktop, keyboard, weak connection and error | The customer sees the next action and can readily recover the form and cart. |

- T13 | Enter from a product page, read terms and return to checkout | Provide a valid link, usable contact and consistent product and shipping information. |

- T14 | Restart, restore backup and roll back a version in testing | Sample data can be reconciled. The sales environment has no active demo login or payment path. |
