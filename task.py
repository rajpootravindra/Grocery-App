import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.mime.application import MIMEApplication
from celery import shared_task
from models import User, Order ,Product
from datetime import datetime, timedelta


# Email configuration
smtp_server = "smtp.gmail.com"
smtp_port = 587
smtp_username = "ravindra870753@gmail.com"
smtp_password = "lmqp rmts lxjw mqun"


@shared_task
def monthly_report():
    today = datetime.now()
    current_month = today.month
    current_year = today.year
    # first day of the current month
    first_day_of_month = datetime(current_year, current_month, 1)

    #last day of the current month
    if current_month == 12:
        last_day_of_month = datetime(current_year + 1, 1, 1) - timedelta(days=1)
    else:
        last_day_of_month = datetime(current_year, current_month + 1, 1) - timedelta(days=1)

    # Query users with the "user" role who  orders in the current month
    users_with_orders = User.query.filter_by(role="user").join(Order).filter(
        Order.placed_on.between(first_day_of_month, last_day_of_month)
    ).all()



    # Creating an SMTP connection
    server = smtplib.SMTP(smtp_server, smtp_port)
    server.starttls()
    server.login(smtp_username, smtp_password)

    for user in users_with_orders:
        # Creating the HTML content for the email
        html_content = f"""
        <html>
            <body>
                <h2>Monthly Activity Report</h2>
                <p>Hello {user.email},</p>
                <p>Here is your monthly activity report:</p>
                <!-- Add your report content here -->
            </body>
        </html>
        """

        # Creating the email message
        msg = MIMEMultipart()
        msg["From"] = smtp_username
        msg["To"] = user.email
        msg["Subject"] = "Monthly Activity Report"
        msg.attach(MIMEText(html_content, "html"))

        # Sending the email
        server.sendmail(smtp_username, user.email, msg.as_string())

    # Closing the SMTP connection
    server.quit()
    return True






# working fine
@shared_task
def Daily_remainder():
      # Creating an SMTP connection
    server = smtplib.SMTP(smtp_server, smtp_port)
    server.starttls()
    server.login(smtp_username, smtp_password)
    users = None
    for u in User.query.all():
        for order  in u.orders:
            if order.placed_on == datetime.now().date():
                break
        else:
            users.append(u)
    for user in users:
        msg=f"Hi! {user.email} have you visited grocery store today"
        server.sendmail('ravindra870753@gmail.com',{user.email},msg)
    server.quit()
    return True

@shared_task
def UserTriggerd_Job():
    products = Product.query.all()
    # creating csv file
    with open('products.csv', 'w') as f:
        f.write("Name,Price,Unit,Expiry Date,Stock Left,Sold,Category\n")
        for product in products:
            f.write(f"{product.name},{product.price_per_unit},{product.unit},{product.expiry_date},{product.stock},{product.sold},{product.category.name}\n")
    return True