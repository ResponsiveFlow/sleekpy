import logging

log: logging.Logger = logging.getLogger('sleekpy')
# apps made for NiceGUI configure the logger by its old name
logging.Logger.manager.loggerDict.setdefault('nicegui', log)
