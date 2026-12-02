import hashlib

BASE58_ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
TRON_ADDRESS_PREFIX = 0x41


def is_valid_trc20_address(value: str) -> bool:
    """Validate a TRON (TRC20) base58check address: 34 characters starting with T."""
    if not isinstance(value, str) or len(value) != 34 or value[0] != "T":
        return False
    number = 0
    for char in value:
        index = BASE58_ALPHABET.find(char)
        if index < 0:
            return False
        number = number * 58 + index
    raw = number.to_bytes(25, "big") if number < 1 << 200 else b""
    if len(raw) != 25 or raw[0] != TRON_ADDRESS_PREFIX:
        return False
    checksum = hashlib.sha256(hashlib.sha256(raw[:21]).digest()).digest()[:4]
    return checksum == raw[21:]
