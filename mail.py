import smtplib

server = smtplib.SMTP('smtp.gmail.com',587)

server.starttls()
server.login('ravipankaj1998@gmail.com','lmqp rmts lxjw mqun')

server.sendmail('ravindra870753@gmail.com','rnetpoints@gmail.com','Mail sent from ravindra flast test')
print('mail sent')